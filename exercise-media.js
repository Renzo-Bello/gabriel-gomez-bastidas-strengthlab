'use strict';

const exerciseVideoIds = {
  'sentadilla-pendular': 'BdcZWDiIwXA',
  'hip-thrust': 'zbcGIPsNO6g',
  'leg-curl': '0RBoeJ5lN3Y',
  'leg-extension': 'i1m7xGSpPbg',
  'gemelos-maquina': 'Lqpb-IiSFC4',
  'abduccion-cadera': 'swIORfJT2k4',
  'crunch-inverso': 'Bf_Bxev3epc',
  'press-banca': 'xstC9ON1a9w',
  'press-inclinado-mancuernas': 'IP4oeKh1Sd4',
  peck: 'wsNAD1BpiaE',
  'remo-polea-baja': 'vwHG9Jfu4sw',
  jalon: '7JnP8dFbS14',
  'remo-al-pecho': 'ELwKZR6-qXE',
  'crunch-suelo': 'shX_Ux6MxvI',
  'sentadilla-libre': 'vaMYBmJH-tw',
  aductores: 'CjAVezAggkI',
  'curl-polea': 'vd7yyKVcjXw',
  'triceps-polea': 'hkDgozYBKpw',
  'predicador-unilateral': '2o7eZf_aF3A',
  'triceps-polea-sobre-cabeza': 'NJScewjG7AI',
  'press-plano-mancuernas': 'Y_7aHqXeCfQ',
  'press-pecho-maquina': 'YVbiDGkZyx0',
  'cruce-poleas': 'JUDTGZh4rhg',
  'remo-pecho-apoyado': 'FTwvmczf7bE',
  'dominada-asistida': 'J3d03VspRP0',
  'curl-femoral-sentado': 'YLJJJYOfSfc',
  'hip-thrust-maquina': 'KKw3Pueff0I',
  'curl-mancuernas': '4i37Om9vHjE',
  'prensa-piernas': 'Xv-FPPjt4iQ',
  'gemelos-mancuernas': 'hPA98_r-6e4',
  'abduccion-polea': 'WUQMCSY_imE',
  'aduccion-polea': 'eojZ_SlS8Fk',
  'triceps-cuerda': 'ZzNuKaKwCJA',
};

const EXERCISE_MEDIA = Object.freeze(Object.fromEntries(
  Object.entries(exerciseVideoIds).map(([id, video]) => [id, Object.freeze({
    image: 'assets/guia-' + id + '.jpg',
    video: 'https://www.youtube.com/watch?v=' + video,
  })]),
));
