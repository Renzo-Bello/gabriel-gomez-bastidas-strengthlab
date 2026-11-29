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
const RPE_EXCEPTIONS = new Set(['press-banca', 'sentadilla-libre', 'sentadilla-pendular']);

// Each occurrence gets its own set prescription. Exercise IDs link load history across days.
function exercise(id, name, blocks, options = {}) {
  const { note = '', body = false, tempo } = options;
  const { image = '', video = '' } = EXERCISE_MEDIA[id] || {};
  return {
    id, name, image, note, body, video, intensity: 'RPE', tempo,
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
const bench = () => exercise('press-banca', 'Press banca con barra', [
  ...rpeBlock('Serie Bilbo', 1, '15–50', 8),
  ...rpeBlock('Back off', 2, '8–12', 7),
], {
  note: 'Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Termina a RPE 8. Para los back off, elige una carga que permita 8–12 repeticiones controladas a RPE 7.',
});

const DEFAULT_TRAINING_DAYS = [
  {
    name: 'Pierna Anterior',
    subtitle: 'Cuádriceps, aductores, gemelos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('sentadilla-libre', 'Sentadilla libre con barra', rpeBlock('Básico', 4, '6', 7), {
        tempo: '3-0-0',
        note: 'Baja en 3 segundos, cambia de dirección sin pausa y sube con intención rápida y control. Haz las series de aproximación antes de las 4 de trabajo.',
      }),
      exercise('leg-extension', 'Extensión de cuádriceps', rpeBlock('Accesorio', 4, '10', 10), {
        note: 'Controla la bajada. La última repetición debe salir completa y con buena técnica.',
      }),
      exercise('aductores', 'Aducción de cadera en máquina', rpeBlock('Accesorio', 3, '10', 10), {
        note: 'Junta las piernas con control y mantén la espalda apoyada.',
      }),
      exercise('gemelos-maquina', 'Elevación de gemelos en máquina', rpeBlock('Accesorio', 3, '10', 10), {
        note: 'Pausa un instante abajo y sube sin rebote.',
      }),
      exercise('crunch-maquina', 'Crunch abdominal en máquina', rpeBlock('Abdominales', 3, '10', 10), {
        note: 'Acerca las costillas a la pelvis y vuelve con control. Conserva el recorrido en la última repetición.',
      }),
    ],
  },
  {
    name: 'Pecho y espalda',
    subtitle: 'Tres ejercicios de pecho y tres de espalda',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      bench(),
      exercise('peck', 'Pec deck', rpeBlock('Accesorio', 3, '12', 10), {
        note: 'Mantén la espalda apoyada en el respaldo y acerca los brazos con control.',
      }),
      exercise('press-pecho-maquina', 'Press de pecho en máquina', rpeBlock('Básico', 3, '10', 10), {
        note: 'Ajusta el asiento para que las manillas queden a la altura del pecho.',
      }),
      exercise('remo-t', 'Remo T con pecho apoyado', rpeBlock('Básico', 3, '10', 10), {
        note: 'Mantén el pecho contra el apoyo y lleva los codos hacia atrás.',
      }),
      exercise('jalon', 'Jalón al pecho con agarre amplio', rpeBlock('Básico', 3, '10', 10), {
        note: 'Baja la barra hacia la parte alta del pecho con el torso estable.',
      }),
      exercise('remo-unilateral-maquina', 'Remo unilateral en máquina', rpeBlock('Accesorio', 2, '12', 10), {
        note: 'Completa las repeticiones por lado y registra la carga de cada brazo. Evita girar el torso.',
      }),
    ],
  },
  {
    name: 'Pierna Posterior',
    subtitle: 'Isquiotibiales, glúteos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('peso-muerto-rumano', 'Peso muerto rumano con barra', rpeBlock('Básico', 3, '8', 10), {
        note: 'Lleva la cadera hacia atrás con las rodillas levemente flexionadas. Mantén la barra cerca del cuerpo y detén la bajada donde aún puedas mantener la espalda neutra.',
      }),
      exercise('hip-thrust', 'Hip thrust', rpeBlock('Básico', 3, '10', 10), {
        note: 'Haz una pausa breve arriba con la pelvis estable.',
      }),
      exercise('leg-curl', 'Curl femoral', rpeBlock('Accesorio', 3, '10', 10), {
        note: 'Alinea la rodilla con el eje del equipo y controla el regreso.',
      }),
      exercise('abduccion-cadera', 'Abducción de cadera en máquina', rpeBlock('Accesorio', 2, '12–20', 10), {
        note: 'Separa las rodillas con control y mantén la pelvis estable.',
      }),
      exercise('crunch-inverso', 'Crunch inverso', rpeBlock('Abdominales', 2, '10–15', 10), {
        body: true,
        note: 'Eleva la pelvis sin balancear las piernas.',
      }),
    ],
  },
  {
    name: 'Brazos',
    subtitle: 'Hombros, bíceps, tríceps y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('press-militar-barra', 'Press militar con barra', rpeBlock('Básico', 3, '8', 10), {
        note: 'De pie, mantén el abdomen firme y evita arquear la zona lumbar.',
      }),
      exercise('predicador-unilateral', 'Curl de bíceps predicador unilateral con mancuerna', rpeBlock('Accesorio', 3, '10', 10), {
        note: 'Haz las repeticiones por brazo. Mantén el brazo apoyado en el banco y registra los kg de la mancuerna.',
      }),
      exercise('triceps-barra-amplia', 'Extensión de tríceps en polea con barra amplia', rpeBlock('Accesorio', 3, '12', 10), {
        note: 'Usa una barra recta larga y un agarre cómodo, alrededor del ancho de los hombros. Mantén los codos estables.',
      }),
      exercise('curl-polea', 'Curl de bíceps en polea', rpeBlock('Accesorio', 3, '12', 10), {
        note: 'Mantén los codos cerca del torso y controla la bajada.',
      }),
      exercise('press-frances-z', 'Press francés tumbado con barra Z', rpeBlock('Accesorio', 2, '10', 10), {
        note: 'Acostado en un banco plano, flexiona los codos para bajar la barra con control y extiéndelos para subir.',
      }),
      exercise('rodillas-fondera', 'Elevación de rodillas en fondera', rpeBlock('Abdominales', 3, '10–15', 10), {
        body: true,
        note: 'Apoya los antebrazos y eleva las rodillas sin balancearte. Acerca la pelvis a las costillas al final.',
      }),
    ],
  },
];

const PUBLISHED_PROGRAM = (() => {
  try { return ProgramConfig.normalize(window.GABRIEL_PROGRAM ?? null); }
  catch { return null; }
})();
const PUBLISHED_PROGRAM_ID = PUBLISHED_PROGRAM?.id || '';
const TRAINING_DAYS = PUBLISHED_PROGRAM?.days || DEFAULT_TRAINING_DAYS;
const ROUTINE = structuredClone(TRAINING_DAYS);
