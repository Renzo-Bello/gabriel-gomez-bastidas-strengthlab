'use strict';

const Plan = (() => {
  const REVISION = 9;
  const RIR = ProgramConfig.RESERVE_VALUES;
  const BLOCK_TYPES = ProgramConfig.BLOCK_TYPES;

  const key = (day, id) => day + ':' + id;
  const slots = () => ROUTINE.flatMap((day, index) => day.exercises.map((ex, i) => ({
    id: key(index, ex.id),
    ex,
    base: TRAINING_DAYS[index].exercises[i],
  })));
  const repsText = ex => ex.blocks.map(block => block.reps).join(' / ');

  const safeVideo = ProgramConfig.video;
  const belongsToProgram = input => (input?.programId || '') === PUBLISHED_PROGRAM_ID;

  function validDose(item) {
    return item && Number.isInteger(item.sets) && item.sets >= 1 && item.sets <= 8 &&
      typeof item.reps === 'string' && item.reps.length <= 60 &&
      Array.isArray(item.rir) && item.rir.length === item.sets && item.rir.every(rir => RIR.includes(rir));
  }

  function validate(input) {
    if (!belongsToProgram(input)) throw Error('La pauta corresponde a una publicación anterior.');
    const available = new Set(slots().map(slot => slot.id));
    if (!input || input.version !== 1 || input.revision !== REVISION || !PROFILE.acceptsAthlete(input.athlete) ||
        !Array.isArray(input.exercises) || input.exercises.length !== available.size) {
      throw Error(`Pauta inválida para ${PROFILE.name}.`);
    }

    const exercises = input.exercises.map(item => {
      if (!available.delete(item?.id) || !validDose(item) ||
          typeof item.video !== 'string' || (item.video && !safeVideo(item.video))) {
        throw Error('Revisa la intensidad y las direcciones de los videos.');
      }
      return { id: item.id, sets: item.sets, reps: item.reps, rir: [...item.rir], video: safeVideo(item.video) };
    });
    return { version: 1, revision: REVISION, athlete: PROFILE.id, programId: PUBLISHED_PROGRAM_ID, exercises };
  }

  function current() {
    return {
      version: 1, revision: REVISION, athlete: PROFILE.id, programId: PUBLISHED_PROGRAM_ID,
      exercises: slots().map(({ id, ex }) => ({
        id,
        sets: ex.targetRir.length,
        reps: repsText(ex),
        rir: [...ex.targetRir],
        video: ex.video,
      })),
    };
  }

  function apply(input) {
    const clean = validate(input);
    const byId = new Map(clean.exercises.map(item => [item.id, item]));
    for (const { id, ex, base } of slots()) {
      const item = byId.get(id);
      if (item.sets === ex.targetRir.length && item.reps === repsText(ex)) {
        ex.targetRir = item.rir;
        ex.video = item.video || EXERCISE_MEDIA[ex.id]?.video || '';
        continue;
      }
      const [first, backOff] = base.blocks;
      // A pair of rep ranges edits the first set and back off independently.
      // One range applies to both blocks.
      const ranges = backOff ? item.reps.split(/\s*\/\s*/, 2) : [item.reps];
      const firstReps = ranges[0] || 'Por pautar';
      const hasBackOff = backOff && item.sets > 1;
      ex.blocks = [{ type: first.type, sets: hasBackOff ? 1 : item.sets, reps: firstReps }];
      if (hasBackOff) {
        ex.blocks.push({ type: backOff.type, sets: item.sets - 1, reps: ranges[1] || firstReps });
      }
      ex.targetRir = item.rir;
      ex.video = item.video || EXERCISE_MEDIA[ex.id]?.video || '';
    }
    return clean;
  }

  function hasExerciseRecord(sets) {
    return sets?.some(set => set && (set.kg !== '' || set.reps !== '' || (set.rir ?? '') !== '' || set.done)) ?? false;
  }

  function hasRecord(session) {
    return session.cardioDone || session.cardioSkipped || session.finished ||
      Object.values(session.entries || {}).some(hasExerciseRecord);
  }

  const forDay = day => structuredClone(ROUTINE[day]);
  function routineForRevision(revision) {
    if (revision === REVISION) return ROUTINE;
    if (revision === 8) return LEGACY_HIP_ROUTINE;
    if (revision === 7) return LEGACY_RPE10_ROUTINE;
    if (revision === 6) return LEGACY_TORSO_ROUTINE;
    if (revision === 5) return LEGACY_LEG_RPE_ROUTINE;
    if (revision === 4) return LEGACY_SPLIT_ROUTINE;
    if (revision === 3) return PREVIOUS_ROUTINE;
    return LEGACY_ROUTINE;
  }
  function refreshEmptySessions(state) {
    for (const session of Object.values(state.sessions)) {
      if (session.routineRevision === REVISION && !hasRecord(session)) {
        session.plan = forDay(session.day);
        session.entries = {};
        try { validateExerciseSwaps(session, session.plan); }
        catch { delete session.exerciseSwaps; }
      }
    }
  }

  function upgrade(input) {
    if (!belongsToProgram(input)) throw Error('La pauta corresponde a una publicación anterior.');
    if (input?.revision === REVISION) return validate(input);
    if (!PROFILE.acceptsAthlete(input?.athlete) || input.version !== 1 ||
        ![undefined, 1, 2, 3, 4, 5, 6, 7, 8].includes(input.revision) || !Array.isArray(input.exercises)) {
      throw Error('Pauta anterior inválida.');
    }

    const priorSlots = new Map(input.exercises.map(item => [item?.id, item]));
    const priorDefaults = new Map(routineForRevision(input.revision).flatMap((day, dayIndex) =>
      day.exercises.map(ex => [input.revision >= 3 ? key(dayIndex, ex.id) : ex.id, safeVideo(ex.video)])));
    const customVideos = new Map();
    for (const [id, prior] of priorSlots) {
      const video = safeVideo(prior?.video);
      if (typeof id === 'string' && video && video !== priorDefaults.get(id)) {
        customVideos.set(id.replace(/^\d+:/, ''), video);
      }
    }

    const next = current();
    for (const item of next.exercises) {
      const prior = priorSlots.get(item.id);
      const exerciseId = item.id.split(':')[1];
      const sameSlot = [6, 7, 8].includes(input.revision) || (input.revision === 5 && /^[02]:/.test(item.id));
      // Keep series and repetitions when only the prescribed effort changed.
      if (sameSlot && item.id !== '0:aductores' && validDose(prior)) {
        const defaultRir = item.rir[0];
        item.sets = prior.sets;
        item.reps = prior.reps;
        item.rir = input.revision >= 7 || RPE_EXCEPTIONS.has(exerciseId)
          ? prior.rir.map(value => value || defaultRir)
          : Array(prior.sets).fill('0');
      }
      const video = customVideos.get(exerciseId);
      if (video) item.video = video;
    }
    return validate(next);
  }

  function encode(plan) {
    const bytes = new TextEncoder().encode(JSON.stringify(validate(plan)));
    return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''))
      .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }

  function decode(text) {
    if (text.length > 140000) throw Error('Enlace demasiado largo.');
    const bytes = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
    const input = JSON.parse(new TextDecoder().decode(bytes));
    return [3, 4, 5, 6, 7, 8].includes(input?.revision) ? upgrade(input) : validate(input);
  }

  return { REVISION, RIR, BLOCK_TYPES, key, repsText, safeVideo, belongsToProgram, validate, current, apply, upgrade,
    forDay, routineForRevision, hasExerciseRecord, hasRecord, refreshEmptySessions, encode, decode };
})();
