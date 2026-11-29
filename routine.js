'use strict';

const PROFILE = Object.freeze({
  name: 'Gabriel Gómez Bastidas',
  id: 'gabriel-gomez-bastidas',
  legacyId: 'camilo',
  // GitHub Pages keeps the same origin when the repository path changes.
  storageKey: 'strengthlab-camilo-v1',
  acceptsAthlete(id) {
    return id === this.id || id === this.legacyId;
  },
});

const CARDIO_MINUTES = 20;

// Each occurrence gets its own set prescription. Exercise IDs link load history across days.
function exercise(id, name, blocks, options = {}) {
  const { note = '', body = false, intensity, tempo } = options;
  const { image = '', video = '' } = EXERCISE_MEDIA[id] || {};
  return {
    id, name, image, note, body, video, intensity, tempo,
    blocks: blocks.map(({ type, sets, reps }) => ({ type, sets, reps })),
    targetRir: blocks.flatMap(({ sets, rir }) => Array(sets).fill(rir)),
  };
}

// Store repetitions in reserve so existing logs and shared plans remain compatible.
function rpeBlock(type, sets, reps, rpe) {
  return [{ type, sets, reps, rir: rpe === undefined ? '' : String(10 - rpe) }];
}

const basic = (sets, reps) => [{ type: 'Básico', sets, reps, rir: '2' }];
const accessory = (sets, reps) => [{ type: 'Accesorio', sets, reps, rir: '2' }];
const abs = (reps) => [{ type: 'Abdominales', sets: 2, reps, rir: '2' }];

const bench = () => exercise('press-banca', 'Press banca con barra', [
  { type: 'Serie Bilbo', sets: 1, reps: '15–50', rir: '2' },
  { type: 'Back off', sets: 2, reps: '8–12', rir: '3' },
], {
  note: 'Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Para con unas 2 repeticiones en reserva. Para los back off, elige una carga que te permita hacer 8–12 repeticiones controladas a RIR 3.',
});
const peck = (sets) => exercise('peck', 'Pec deck', accessory(sets, '12–15'), {
});
const biceps = (sets) => exercise('curl-polea', 'Curl de bíceps en polea', accessory(sets, '12'), {
  note: 'Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.',
});
const triceps = (sets) => exercise('triceps-polea', 'Extensión de tríceps en polea', accessory(sets, '10–15'), {
  note: 'Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.',
});
const crunch = () => exercise('crunch-suelo', 'Crunch en suelo', abs('12–15'), {
  body: true, note: 'Acerca las costillas a la pelvis sin tirar del cuello.',
});

const TRAINING_DAYS = [
  {
    name: 'Pierna Anterior',
    subtitle: 'Cuádriceps, gemelos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('sentadilla-libre', 'Sentadilla libre con barra', rpeBlock('Básico', 4, '6', 7), {
        intensity: 'RPE',
        tempo: '3-0-0',
        note: 'Baja en 3 segundos, cambia de dirección sin pausa y sube con intención rápida y control. Haz las series de aproximación antes de las 4 de trabajo.',
      }),
      exercise('leg-extension', 'Extensión de cuádriceps', rpeBlock('Accesorio', 4, '10', 10), {
        intensity: 'RPE',
        note: 'Controla la bajada. La última repetición debe salir completa y con buena técnica.',
      }),
      exercise('gemelos-maquina', 'Elevación de gemelos en máquina', rpeBlock('Accesorio', 3, '10'), {
        intensity: 'RPE',
        note: 'Pausa un instante abajo y sube sin rebote.',
      }),
      exercise('crunch-maquina', 'Crunch abdominal en máquina', rpeBlock('Abdominales', 3, '10', 10), {
        intensity: 'RPE',
        note: 'Acerca las costillas a la pelvis y vuelve con control. Conserva el recorrido en la última repetición.',
      }),
    ],
  },
  {
    name: 'Superior A',
    subtitle: 'Pecho, espalda y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      bench(),
      exercise('press-inclinado-mancuernas', 'Press inclinado con mancuernas', basic(3, '8–12'), {
        note: 'Controla la bajada y registra los kg de cada mancuerna.',
      }),
      peck(2),
      exercise('remo-polea-baja', 'Remo sentado en polea baja', basic(3, '8–12'), {
        note: 'Lleva los codos hacia atrás sin balancear el torso.',
      }),
      exercise('jalon', 'Jalón al pecho en polea alta', basic(3, '8–12'), {
        note: 'Baja el agarre hacia la parte alta del pecho con el torso estable.',
      }),
      exercise('remo-al-pecho', 'Remo al pecho en polea', accessory(2, '10–12'), {
        note: 'Lleva el agarre hacia la parte alta del pecho con los codos abiertos.',
      }),
      crunch(),
    ],
  },
  {
    name: 'Pierna Posterior',
    subtitle: 'Isquiotibiales, glúteos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('peso-muerto-rumano', 'Peso muerto rumano con barra', rpeBlock('Básico', 3, '8', 7), {
        intensity: 'RPE',
        note: 'Lleva la cadera hacia atrás con las rodillas levemente flexionadas. Mantén la barra cerca del cuerpo y detén la bajada donde aún puedas mantener la espalda neutra.',
      }),
      exercise('hip-thrust', 'Hip thrust', rpeBlock('Básico', 3, '10', 8), {
        intensity: 'RPE',
        note: 'Haz una pausa breve arriba con la pelvis estable.',
      }),
      exercise('leg-curl', 'Curl femoral', rpeBlock('Accesorio', 3, '10', 8), {
        intensity: 'RPE',
        note: 'Alinea la rodilla con el eje del equipo y controla el regreso.',
      }),
      exercise('crunch-inverso', 'Crunch inverso', rpeBlock('Abdominales', 2, '10–15', 8), {
        intensity: 'RPE',
        body: true,
        note: 'Eleva la pelvis sin balancear las piernas.',
      }),
    ],
  },
  {
    name: 'Brazos',
    subtitle: 'Bíceps, tríceps y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      biceps(3),
      triceps(3),
      exercise('predicador-unilateral', 'Curl de bíceps predicador unilateral', accessory(3, '10–12'), {
        note: 'Haz las repeticiones por brazo y registra los kg de la mancuerna.',
      }),
      exercise('triceps-polea-sobre-cabeza', 'Extensión de tríceps en polea sobre la cabeza', accessory(3, '12–15'), {
        note: 'Mantén los codos estables y controla el regreso de la cuerda.',
      }),
      crunch(),
    ],
  },
];

const ROUTINE = structuredClone(TRAINING_DAYS);
