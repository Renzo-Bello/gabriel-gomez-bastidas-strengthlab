'use strict';

const SWAP_EXERCISES = [
  exercise('press-militar-maquina', 'Press militar en máquina', rpeBlock('Básico', 3, '8', 10), {
    note: 'Ajusta el asiento para partir con las manillas cerca de los hombros. Mantén los pies firmes y la espalda apoyada al empujar.',
  }),
  exercise('vuelos-laterales', 'Vuelos laterales con mancuernas', rpeBlock('Accesorio', 2, '12–15', 10), {
    note: 'Eleva los brazos hasta la altura de los hombros con los codos levemente flexionados. Baja con control y registra los kg por mancuerna.',
  }),
  exercise('remo-polea-baja', 'Remo sentado en polea baja', rpeBlock('Básico', 3, '10', 8), {
    note: 'Usa agarre neutro y rema hacia las costillas bajas sin balancear el torso.',
  }),
  exercise('crunch-suelo', 'Crunch abdominal en suelo', rpeBlock('Abdominales', 3, '12–15', 8), {
    body: true,
    note: 'Acerca las costillas a la pelvis sin tirar del cuello.',
  }),
  exercise('peso-muerto-rumano-mancuernas', 'Peso muerto rumano con mancuernas', rpeBlock('Básico', 3, '8', 7), {
    note: 'Registra los kilos de cada mancuerna y mantén las pesas cerca de las piernas.',
  }),
  exercise('press-plano-mancuernas', 'Press plano con mancuernas', basic(3, '8–12'), {
    note: 'Registra los kg de cada mancuerna. Si lo usas en lugar del press banca Bilbo, haz series convencionales.',
  }),
  exercise('press-pecho-maquina', 'Press de pecho en máquina', basic(3, '8–12'), {
    note: 'Ajusta la altura del asiento para que las manillas queden a la altura del pecho.',
  }),
  exercise('cruce-poleas', 'Cruce de poleas para pecho', accessory(2, '12–15'), {
    note: 'Mantén una leve flexión de codos y junta las manos delante del pecho.',
  }),
  exercise('remo-pecho-apoyado', 'Remo en máquina con pecho apoyado', basic(3, '8–12'), {
    note: 'Apoya el pecho en la almohadilla y evita despegarlo mientras remas.',
  }),
  exercise('dominada-asistida', 'Dominada asistida en máquina', basic(3, '8–12'), {
    note: 'Registra los kg de asistencia. Una ayuda menor hace más exigente la serie.',
  }),
  exercise('curl-femoral-sentado', 'Curl femoral sentado', accessory(3, '10–15'), {
    note: 'Alinea las rodillas con el eje y ajusta el rodillo que sujeta los muslos.',
  }),
  exercise('hip-thrust-maquina', 'Hip thrust en máquina', basic(3, '12'), {
    note: 'Coloca el apoyo sobre el pliegue de las caderas y haz una pausa breve arriba.',
  }),
  exercise('curl-mancuernas', 'Curl de bíceps con mancuernas', accessory(3, '10–12'), {
    note: 'Registra los kg por mancuerna. Mantén los codos cerca del torso.',
  }),
  exercise('prensa-piernas', 'Prensa de piernas a 45°', basic(3, '10–12'), {
    note: 'Mantén los pies apoyados y baja hasta donde puedas conservar la pelvis sobre el respaldo.',
  }),
  exercise('gemelos-mancuernas', 'Elevación de gemelos con mancuernas', accessory(2, '12–15'), {
    note: 'Registra los kg por mancuerna. Usa un apoyo firme para los antepiés y evita el rebote.',
  }),
  exercise('abduccion-polea', 'Abducción de cadera en polea', accessory(2, '12–20'), {
    note: 'Completa las repeticiones por lado. Separa la pierna con la pelvis estable.',
  }),
  exercise('aduccion-polea', 'Aducción de cadera en polea', accessory(2, '12–20'), {
    note: 'Completa las repeticiones por lado. Acerca la pierna hacia la línea media con control.',
  }),
  exercise('triceps-cuerda', 'Extensión de tríceps en polea con cuerda', accessory(3, '12–15'), {
    note: 'Mantén los codos junto al cuerpo y separa suavemente las puntas de la cuerda al final.',
  }),
];

const EXERCISE_CATALOG = new Map(
  [...LEGACY_SPLIT_ROUTINE.flatMap(day => day.exercises),
   ...LEGACY_LEG_RPE_ROUTINE.flatMap(day => day.exercises),
   ...SWAP_EXERCISES, ...DEFAULT_TRAINING_DAYS.flatMap(day => day.exercises),
   ...TRAINING_DAYS.flatMap(day => day.exercises)].map(ex => [ex.id, ex]),
);

const SWAPS_BY_EXERCISE = {
  'remo-t': ['remo-polea-baja'],
  'rodillas-fondera': ['crunch-suelo'],
  'press-pecho-maquina': ['press-inclinado-mancuernas', 'press-plano-mancuernas'],
  'remo-unilateral-maquina': ['remo-pecho-apoyado'],
  'triceps-barra-amplia': ['triceps-cuerda'],
  'press-frances-z': ['triceps-polea-sobre-cabeza'],
  'crunch-maquina': ['crunch-suelo'],
  'peso-muerto-rumano': ['peso-muerto-rumano-mancuernas'],
  'sentadilla-pendular': ['sentadilla-libre', 'prensa-piernas'],
  'sentadilla-libre': ['sentadilla-pendular', 'prensa-piernas'],
  'hip-thrust': ['hip-thrust-maquina'],
  'leg-curl': ['curl-femoral-sentado'],
  'leg-extension': ['prensa-piernas'],
  'gemelos-maquina': ['gemelos-mancuernas'],
  'abduccion-cadera': ['abduccion-polea'],
  aductores: ['aduccion-polea'],
  'crunch-inverso': ['crunch-suelo'],
  'crunch-suelo': ['crunch-inverso'],
  'press-banca': ['press-plano-mancuernas', 'press-pecho-maquina'],
  'press-inclinado-mancuernas': ['press-pecho-maquina'],
  peck: ['cruce-poleas'],
  'remo-polea-baja': ['remo-pecho-apoyado'],
  'remo-al-pecho': ['remo-pecho-apoyado'],
  jalon: ['dominada-asistida'],
  'curl-polea': ['curl-mancuernas'],
  'predicador-unilateral': ['curl-mancuernas'],
  'triceps-polea': ['triceps-cuerda'],
  'triceps-polea-sobre-cabeza': ['triceps-cuerda'],
};

function swappedExercise(original, replacementId, revision) {
  const legacyDays = [4, 5, 6, 7, 8].includes(revision) ? Plan.routineForRevision(revision) : null;
  const legacyReplacement = legacyDays?.flatMap(day => day.exercises).find(ex => ex.id === replacementId);
  const replacement = legacyReplacement || EXERCISE_CATALOG.get(replacementId);
  if (!replacement) return original;
  const setCount = original.blocks.reduce((count, block) => count + block.sets, 0);
  const [originalBlock] = original.blocks;
  const [replacementBlock] = replacement.blocks;
  const preservesSquat = original.id === 'sentadilla-libre' && replacementId === 'sentadilla-pendular';
  const preservesHinge = original.id === 'peso-muerto-rumano' && replacementId === 'peso-muerto-rumano-mancuernas';
  const keepsDose = preservesSquat || preservesHinge ||
    (originalBlock.type === 'Top set' && replacementBlock.type === 'Top set');
  const type = replacement.blocks.length > 1 ? 'Básico' : replacementBlock.type;

  // Revision 4 swaps used the templates from that version of the routine.
  if (revision === 4) {
    const template = legacyReplacement;
    if (template) {
      const legacyBlock = template.blocks[0];
      const keepsTopSet = originalBlock.type === 'Top set' && legacyBlock.type === 'Top set';
      return {
        ...template,
        blocks: keepsTopSet ? original.blocks : [{...legacyBlock, sets: setCount}],
        targetRir: keepsTopSet ? original.targetRir : Array(setCount).fill(template.targetRir[0]),
      };
    }
  }

  return {
    ...replacement,
    intensity: original.intensity,
    tempo: keepsDose ? original.tempo : undefined,
    blocks: keepsDose ? original.blocks : [{...replacementBlock, type, sets: setCount}],
    targetRir: revision >= 7 && !RPE_EXCEPTIONS.has(replacementId)
      ? Array(setCount).fill('0')
      : keepsDose ? original.targetRir : Array(setCount).fill(replacement.targetRir[0]),
  };
}

function allowedExerciseSwaps(originalId) {
  return SWAPS_BY_EXERCISE[originalId] || [];
}

function validateExerciseSwaps(session, basePlan) {
  const swaps = session.exerciseSwaps;
  if (swaps === undefined) return;
  if (![4, 5, 6, 7, 8, Plan.REVISION].includes(session.routineRevision) || !swaps || typeof swaps !== 'object' || Array.isArray(swaps)) {
    throw Error('Intercambios de ejercicios inválidos.');
  }

  const originals = new Set(basePlan.exercises.map(ex => ex.id));
  for (const [original, replacement] of Object.entries(swaps)) {
    if (!originals.has(original) || !allowedExerciseSwaps(original).includes(replacement)) {
      throw Error('Intercambio de ejercicio inválido.');
    }
  }
  const selected = basePlan.exercises.map(ex => swaps[ex.id] ?? ex.id);
  if (new Set(selected).size !== selected.length) throw Error('Los intercambios repiten un ejercicio.');
}
