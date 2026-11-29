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
  const { image = '', note = '', body = false } = options;
  return {
    id, name, image, note, body, video: '',
    blocks: blocks.map(({ type, sets, reps }) => ({ type, sets, reps })),
    targetRir: blocks.flatMap(({ sets, rir }) => Array(sets).fill(rir)),
  };
}

const topAndBackOff = (topReps, backOffReps) => [
  { type: 'Top set', sets: 1, reps: topReps, rir: '2' },
  { type: 'Back off', sets: 2, reps: backOffReps, rir: '3' },
];
const basic = (sets, reps) => [{ type: 'Básico', sets, reps, rir: '2' }];
const accessory = (sets, reps) => [{ type: 'Accesorio', sets, reps, rir: '2' }];
const abs = (reps) => [{ type: 'Abdominales', sets: 2, reps, rir: '2' }];

const bench = () => exercise('press-banca', 'Press banca con barra', [
  { type: 'Serie Bilbo', sets: 1, reps: '15–50', rir: '2' },
  { type: 'Back off', sets: 2, reps: '8–12', rir: '3' },
], {
  image: 'assets/ref-press-banca.webp',
  note: 'Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Para con unas 2 repeticiones en reserva. Para los back off, elige una carga que te permita hacer 8–12 repeticiones controladas a RIR 3.',
});
const hipThrust = () => exercise('hip-thrust', 'Hip thrust', basic(3, '12'), {
  image: 'assets/ref-hip-thrust.webp',
  note: 'Referencia previa: 120 kg × 12. Haz una pausa breve arriba con la pelvis estable.',
});
const legCurl = (sets) => exercise('leg-curl', 'Curl femoral', accessory(sets, '10–15'), {
  image: 'assets/ai-leg-curl.jpg',
  note: 'Ajusta la máquina y registra tu carga inicial cuando completes el rango con el RIR pautado.',
});
const legExtension = () => exercise('leg-extension', 'Extensión de piernas', accessory(3, '12'), {
  image: 'assets/ai-leg-extension.jpg',
  note: 'Referencia previa: 126 kg × 12 en tu máquina. Controla la bajada durante 2–3 segundos.',
});
const calves = () => exercise('gemelos-maquina', 'Elevación de gemelos en máquina', accessory(2, '12–15'), {
  image: 'assets/ref-gemelos-maquina.jpg',
  note: 'Carga previa por confirmar. Anota los kg reales que permitan completar el rango con el RIR pautado. Pausa abajo y sube sin rebote.',
});
const peck = (sets) => exercise('peck', 'Pec deck', accessory(sets, '12–15'), {
  image: 'assets/ai-peck.jpg',
});
const biceps = (sets) => exercise('curl-polea', 'Curl de bíceps en polea', accessory(sets, '12'), {
  image: 'assets/ref-curl-polea.jpg',
  note: 'Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.',
});
const triceps = (sets) => exercise('triceps-polea', 'Extensión de tríceps en polea', accessory(sets, '10–15'), {
  image: 'assets/ai-extension-triceps.jpg',
  note: 'Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.',
});
const reverseCrunch = () => exercise('crunch-inverso', 'Crunch inverso', abs('10–15'), {
  image: 'assets/ref-crunch-inverso.jpg',
  body: true, note: 'Eleva la pelvis sin balancear las piernas.',
});
const crunch = () => exercise('crunch-suelo', 'Crunch en suelo', abs('12–15'), {
  image: 'assets/ref-crunch-suelo.jpg',
  body: true, note: 'Acerca las costillas a la pelvis sin tirar del cuello.',
});

const TRAINING_DAYS = [
  {
    name: 'Pierna A',
    subtitle: 'Sentadilla pendular, glúteos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('sentadilla-pendular', 'Sentadilla pendular', topAndBackOff('8–12', '10–12'), {
        image: 'assets/ref-sentadilla-pendular.webp',
        note: 'Referencia previa: 80 kg × 12. Tras el top set, reduce la carga para cumplir las repeticiones con RIR 3.',
      }),
      hipThrust(),
      legCurl(3),
      legExtension(),
      calves(),
      exercise('abduccion-cadera', 'Abducción de cadera en máquina', accessory(2, '12–20'), {
        image: 'assets/ref-abduccion-cadera.jpg',
        note: 'Abre las rodillas con control y mantén estable la pelvis.',
      }),
      reverseCrunch(),
    ],
  },
  {
    name: 'Superior A',
    subtitle: 'Pecho, espalda y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      bench(),
      exercise('press-inclinado-mancuernas', 'Press inclinado con mancuernas', basic(3, '8–12'), {
        image: 'assets/ref-press-inclinado-mancuernas.webp',
        note: 'Controla la bajada y registra los kg de cada mancuerna.',
      }),
      peck(2),
      exercise('remo-polea-baja', 'Remo sentado en polea baja', basic(3, '8–12'), {
        image: 'assets/ref-remo-polea-baja.jpg',
        note: 'Lleva los codos hacia atrás sin balancear el torso.',
      }),
      exercise('jalon', 'Jalón al pecho en polea alta', basic(3, '8–12'), {
        image: 'assets/ai-jalon.jpg',
        note: 'Baja el agarre hacia la parte alta del pecho con el torso estable.',
      }),
      exercise('remo-al-pecho', 'Remo al pecho en polea', accessory(2, '10–12'), {
        image: 'assets/ref-remo-al-pecho.jpg',
        note: 'Lleva el agarre hacia la parte alta del pecho con los codos abiertos.',
      }),
      crunch(),
    ],
  },
  {
    name: 'Pierna B',
    subtitle: 'Sentadilla libre, glúteos y abdominales',
    cardioMinutes: CARDIO_MINUTES,
    exercises: [
      exercise('sentadilla-libre', 'Sentadilla libre con barra', topAndBackOff('8–10', '10–12'), {
        image: 'assets/ref-sentadilla-libre.webp',
        note: 'Referencia previa: 125 kg × 12. Haz las series de aproximación y ajusta la carga del día según el RIR y la técnica.',
      }),
      hipThrust(),
      legCurl(2),
      legExtension(),
      calves(),
      exercise('aductores', 'Aducción de cadera en máquina', accessory(2, '12–20'), {
        image: 'assets/ai-aductores.jpg',
        note: 'Cierra las piernas de forma controlada y mantén la espalda apoyada.',
      }),
      reverseCrunch(),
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
        image: 'assets/ai-predicador-unilateral.jpg',
        note: 'Haz las repeticiones por brazo y registra los kg de la mancuerna.',
      }),
      exercise('triceps-polea-sobre-cabeza', 'Extensión de tríceps en polea sobre la cabeza', accessory(3, '12–15'), {
        image: 'assets/ref-triceps-polea-sobre-cabeza.jpg',
        note: 'Mantén los codos estables y controla el regreso de la cuerda.',
      }),
      crunch(),
    ],
  },
];

const ROUTINE = structuredClone(TRAINING_DAYS);
