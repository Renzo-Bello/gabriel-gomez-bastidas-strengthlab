'use strict';
// Fallback for older backups that do not include a session plan.
const LEGACY_ROUTINE = [
  {
    name: "Empujes",
    subtitle: "Pecho · hombros · tríceps",
    exercises: [
      {"id":"press-pecho","name":"Press de pecho en máquina","blocks":[{"type":"Top set","sets":1,"reps":"6"},{"type":"Back off","sets":2,"reps":"6–8"}],"body":false,"note":"","image":"assets/ai-press-pecho.jpg","targetRir":["1","1","1"],"video":""},
      {"id":"peck","name":"Pec deck","blocks":[{"type":"Main","sets":3,"reps":"10"}],"body":false,"note":"","image":"assets/ai-peck.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"militar-mancuernas","name":"Press militar con mancuernas","blocks":[{"type":"Top set","sets":1,"reps":"6"},{"type":"Back off","sets":2,"reps":"6–8"}],"body":false,"note":"Registra los kg por mancuerna.","image":"assets/ai-militar-mancuernas.jpg","targetRir":["1","1","1"],"video":""},
      {"id":"laterales","name":"Vuelos laterales","blocks":[{"type":"Main","sets":3,"reps":"10"}],"body":false,"note":"Registra los kg por mancuerna.","image":"assets/ai-laterales.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"extension-triceps","name":"Extensión de tríceps","blocks":[{"type":"Top set","sets":1,"reps":"8"},{"type":"Back off","sets":3,"reps":"10"}],"body":false,"note":"","image":"assets/ai-extension-triceps.jpg","targetRir":["F","F","F","F"],"video":""}
    ]
  },
  {
    name: "Tirón",
    subtitle: "Espalda · bíceps",
    exercises: [
      {"id":"jalon","name":"Jalón al pecho con agarre abierto","blocks":[{"type":"Top set","sets":1,"reps":"8"},{"type":"Back off","sets":3,"reps":"10"}],"body":false,"note":"","image":"assets/ai-jalon.jpg","targetRir":["1","1","1","1"],"video":""},
      {"id":"remo-polea-abierto","name":"Remo en polea con agarre abierto","blocks":[{"type":"Main","sets":3,"reps":"8"}],"body":false,"note":"Agarre abierto. Mantén el torso estable.","image":"assets/ai-remo-polea-abierto.jpg","video":"","targetRir":["1","1","1"]},
      {"id":"remo-unilateral","name":"Remo unilateral con mancuerna o máquina","blocks":[{"type":"Main","sets":3,"reps":"10"}],"body":false,"note":"3 × 10 por lado. Usa mancuerna o máquina unilateral y registra los kg por lado. La imagen muestra la variante con mancuerna.","image":"assets/ai-remo-unilateral.jpg","targetRir":["1","1","1"],"video":""},
      {"id":"inclinado-curl","name":"Curl de bíceps en banco inclinado","blocks":[{"type":"Main","sets":3,"reps":"8"}],"body":false,"note":"Por brazo. Registra los kg por mancuerna.","image":"assets/ai-inclinado-curl.jpg","targetRir":["F","F","F"],"video":""}
    ]
  },
  {
    name: "Pierna + brazos",
    subtitle: "Piernas · bíceps · tríceps",
    exercises: [
      {"id":"hack","name":"Hack squat","blocks":[{"type":"Main","sets":3,"reps":"Por pautar"}],"body":false,"note":"Plantilla pendiente de pauta del entrenador. Las filas no indican una dosis aprobada. Ajustar series, repeticiones, recorrido y carga antes de realizar este ejercicio.","image":"assets/ai-hack.jpg","targetRir":["1","1","1"],"video":""},
      {"id":"leg-extension","name":"Extensión de piernas","blocks":[{"type":"Main","sets":3,"reps":"Por pautar"}],"body":false,"note":"Plantilla pendiente de pauta del entrenador. Las filas no indican una dosis aprobada. Ajustar series, repeticiones, recorrido y carga antes de realizar este ejercicio.","image":"assets/ai-leg-extension.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"leg-curl","name":"Curl femoral","blocks":[{"type":"Main","sets":3,"reps":"Por pautar"}],"body":false,"note":"Plantilla pendiente de pauta del entrenador. Las filas no indican una dosis aprobada. Ajustar series, repeticiones, recorrido y carga antes de realizar este ejercicio.","image":"assets/ai-leg-curl.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"aductores","name":"Aductores","blocks":[{"type":"Main","sets":3,"reps":"Por pautar"}],"body":false,"note":"Plantilla pendiente de pauta del entrenador. Las filas no indican una dosis aprobada. Ajustar series, repeticiones, recorrido y carga antes de realizar este ejercicio.","image":"assets/ai-aductores.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"predicador-unilateral","name":"Curl de bíceps predicador unilateral","blocks":[{"type":"Main","sets":3,"reps":"8"}],"body":false,"note":"3 × 8 por brazo. Registra los kg de la mancuerna.","image":"assets/ai-predicador-unilateral.jpg","targetRir":["F","F","F"],"video":""},
      {"id":"triceps-v","name":"Extensión de tríceps con barra V","blocks":[{"type":"Top set","sets":1,"reps":"8"},{"type":"Back off","sets":2,"reps":"10"}],"body":false,"note":"","image":"assets/ai-triceps-v.jpg","targetRir":["F","F","F"],"video":""}
    ]
  }
];

// First four-day routine, retained for revision 3 backups without a plan snapshot.
const PREVIOUS_ROUTINE = [
  {
    name: "Piernas A",
    subtitle: "Sentadilla pendular, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-pendular","name":"Sentadilla pendular","image":"","note":"Referencia previa: 80 kg × 12. Tras el top set, reduce la carga para cumplir las repeticiones con RIR 3.","body":false,"video":"","blocks":[{"type":"Top set","sets":1,"reps":"8–12"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"","note":"Referencia previa: 120 kg × 12. Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"","blocks":[{"type":"Básico","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/ai-leg-curl.jpg","note":"Ajusta la máquina y registra tu carga inicial cuando completes el rango con el RIR pautado.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]},
      {"id":"leg-extension","name":"Extensión de piernas","image":"assets/ai-leg-extension.jpg","note":"Referencia previa: 126 kg × 12 en tu máquina. Controla la bajada durante 2–3 segundos.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"","note":"Carga previa por confirmar. Anota los kg reales que permitan completar el rango con el RIR pautado. Pausa abajo y sube sin rebote.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"abduccion-cadera","name":"Abducción de cadera en máquina","image":"","note":"Abre las rodillas con control y mantén estable la pelvis.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Torso A",
    subtitle: "Pecho, brazos, remo y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"","note":"Referencia previa: 60 kg × 12. Elige la carga del día con RIR 2 y bájala en los back off para dejar unas 3 repeticiones en reserva.","body":false,"video":"","blocks":[{"type":"Top set","sets":1,"reps":"8–10"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"remo-polea-baja","name":"Remo sentado en polea baja","image":"","note":"Lleva los codos hacia atrás sin balancear el torso.","body":false,"video":"","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"peck","name":"Pec deck","image":"assets/ai-peck.jpg","note":"","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"12–15"}],"targetRir":["2","2","2"]},
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"","note":"Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"triceps-polea","name":"Extensión de tríceps en polea","image":"","note":"Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Piernas B",
    subtitle: "Sentadilla libre, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-libre","name":"Sentadilla libre con barra","image":"","note":"Referencia previa: 125 kg × 12. Haz las series de aproximación y ajusta la carga del día según el RIR y la técnica.","body":false,"video":"","blocks":[{"type":"Top set","sets":1,"reps":"8–10"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"","note":"Referencia previa: 120 kg × 12. Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"","blocks":[{"type":"Básico","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/ai-leg-curl.jpg","note":"Ajusta la máquina y registra tu carga inicial cuando completes el rango con el RIR pautado.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"10–15"}],"targetRir":["2","2"]},
      {"id":"leg-extension","name":"Extensión de piernas","image":"assets/ai-leg-extension.jpg","note":"Referencia previa: 126 kg × 12 en tu máquina. Controla la bajada durante 2–3 segundos.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"","note":"Carga previa por confirmar. Anota los kg reales que permitan completar el rango con el RIR pautado. Pausa abajo y sube sin rebote.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"aductores","name":"Aducción de cadera en máquina","image":"assets/ai-aductores.jpg","note":"Cierra las piernas de forma controlada y mantén la espalda apoyada.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Torso B",
    subtitle: "Pecho, brazos, jalón, remo al pecho y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"","note":"Referencia previa: 60 kg × 12. Elige la carga del día con RIR 2 y bájala en los back off para dejar unas 3 repeticiones en reserva.","body":false,"video":"","blocks":[{"type":"Top set","sets":1,"reps":"8–12"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"jalon","name":"Jalón al pecho en polea alta","image":"assets/ai-jalon.jpg","note":"Baja el agarre hacia la parte alta del pecho con el torso estable.","body":false,"video":"","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"remo-al-pecho","name":"Remo al pecho en polea","image":"","note":"Lleva el agarre a la parte alta del pecho con los codos abiertos y los hombros lejos de las orejas.","body":false,"video":"","blocks":[{"type":"Básico","sets":2,"reps":"10–12"}],"targetRir":["2","2"]},
      {"id":"peck","name":"Pec deck","image":"assets/ai-peck.jpg","note":"","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"","note":"Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"12"}],"targetRir":["2","2"]},
      {"id":"triceps-polea","name":"Extensión de tríceps en polea","image":"","note":"Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.","body":false,"video":"","blocks":[{"type":"Accesorio","sets":2,"reps":"10–15"}],"targetRir":["2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
];

// Revision 4 before separating anterior and posterior legs.
const LEGACY_SPLIT_ROUTINE = [
  {
    name: "Pierna A",
    subtitle: "Sentadilla pendular, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-pendular","name":"Sentadilla pendular","image":"assets/guia-sentadilla-pendular.jpg","note":"Referencia previa: 80 kg × 12. Tras el top set, reduce la carga para cumplir las repeticiones con RIR 3.","body":false,"video":"https://www.youtube.com/watch?v=BdcZWDiIwXA","blocks":[{"type":"Top set","sets":1,"reps":"8–12"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"assets/guia-hip-thrust.jpg","note":"Referencia previa: 120 kg × 12. Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"https://www.youtube.com/watch?v=zbcGIPsNO6g","blocks":[{"type":"Básico","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/guia-leg-curl.jpg","note":"Ajusta la máquina y registra tu carga inicial cuando completes el rango con el RIR pautado.","body":false,"video":"https://www.youtube.com/watch?v=0RBoeJ5lN3Y","blocks":[{"type":"Accesorio","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]},
      {"id":"leg-extension","name":"Extensión de piernas","image":"assets/guia-leg-extension.jpg","note":"Referencia previa: 126 kg × 12 en tu máquina. Controla la bajada durante 2–3 segundos.","body":false,"video":"https://www.youtube.com/watch?v=i1m7xGSpPbg","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"assets/guia-gemelos-maquina.jpg","note":"Carga previa por confirmar. Anota los kg reales que permitan completar el rango con el RIR pautado. Pausa abajo y sube sin rebote.","body":false,"video":"https://www.youtube.com/watch?v=Lqpb-IiSFC4","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"abduccion-cadera","name":"Abducción de cadera en máquina","image":"assets/guia-abduccion-cadera.jpg","note":"Abre las rodillas con control y mantén estable la pelvis.","body":false,"video":"https://www.youtube.com/watch?v=swIORfJT2k4","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"assets/guia-crunch-inverso.jpg","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"https://www.youtube.com/watch?v=Bf_Bxev3epc","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Superior A",
    subtitle: "Pecho, espalda y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"assets/guia-press-banca.jpg","note":"Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Para con unas 2 repeticiones en reserva. Para los back off, elige una carga que te permita hacer 8–12 repeticiones controladas a RIR 3.","body":false,"video":"https://www.youtube.com/watch?v=xstC9ON1a9w","blocks":[{"type":"Serie Bilbo","sets":1,"reps":"15–50"},{"type":"Back off","sets":2,"reps":"8–12"}],"targetRir":["2","3","3"]},
      {"id":"press-inclinado-mancuernas","name":"Press inclinado con mancuernas","image":"assets/guia-press-inclinado-mancuernas.jpg","note":"Controla la bajada y registra los kg de cada mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=IP4oeKh1Sd4","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"peck","name":"Pec deck","image":"assets/guia-peck.jpg","note":"","body":false,"video":"https://www.youtube.com/watch?v=wsNAD1BpiaE","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"remo-polea-baja","name":"Remo sentado en polea baja","image":"assets/guia-remo-polea-baja.jpg","note":"Lleva los codos hacia atrás sin balancear el torso.","body":false,"video":"https://www.youtube.com/watch?v=vwHG9Jfu4sw","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"jalon","name":"Jalón al pecho en polea alta","image":"assets/guia-jalon.jpg","note":"Baja el agarre hacia la parte alta del pecho con el torso estable.","body":false,"video":"https://www.youtube.com/watch?v=7JnP8dFbS14","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"remo-al-pecho","name":"Remo al pecho en polea","image":"assets/guia-remo-al-pecho.jpg","note":"Lleva el agarre hacia la parte alta del pecho con los codos abiertos.","body":false,"video":"https://www.youtube.com/watch?v=ELwKZR6-qXE","blocks":[{"type":"Accesorio","sets":2,"reps":"10–12"}],"targetRir":["2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"assets/guia-crunch-suelo.jpg","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"https://www.youtube.com/watch?v=shX_Ux6MxvI","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Pierna B",
    subtitle: "Sentadilla libre, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-libre","name":"Sentadilla libre con barra","image":"assets/guia-sentadilla-libre.jpg","note":"Referencia previa: 125 kg × 12. Haz las series de aproximación y ajusta la carga del día según el RIR y la técnica.","body":false,"video":"https://www.youtube.com/watch?v=vaMYBmJH-tw","blocks":[{"type":"Top set","sets":1,"reps":"8–10"},{"type":"Back off","sets":2,"reps":"10–12"}],"targetRir":["2","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"assets/guia-hip-thrust.jpg","note":"Referencia previa: 120 kg × 12. Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"https://www.youtube.com/watch?v=zbcGIPsNO6g","blocks":[{"type":"Básico","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/guia-leg-curl.jpg","note":"Ajusta la máquina y registra tu carga inicial cuando completes el rango con el RIR pautado.","body":false,"video":"https://www.youtube.com/watch?v=0RBoeJ5lN3Y","blocks":[{"type":"Accesorio","sets":2,"reps":"10–15"}],"targetRir":["2","2"]},
      {"id":"leg-extension","name":"Extensión de piernas","image":"assets/guia-leg-extension.jpg","note":"Referencia previa: 126 kg × 12 en tu máquina. Controla la bajada durante 2–3 segundos.","body":false,"video":"https://www.youtube.com/watch?v=i1m7xGSpPbg","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"assets/guia-gemelos-maquina.jpg","note":"Carga previa por confirmar. Anota los kg reales que permitan completar el rango con el RIR pautado. Pausa abajo y sube sin rebote.","body":false,"video":"https://www.youtube.com/watch?v=Lqpb-IiSFC4","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"aductores","name":"Aducción de cadera en máquina","image":"assets/guia-aductores.jpg","note":"Cierra las piernas de forma controlada y mantén la espalda apoyada.","body":false,"video":"https://www.youtube.com/watch?v=CjAVezAggkI","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"assets/guia-crunch-inverso.jpg","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"https://www.youtube.com/watch?v=Bf_Bxev3epc","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Brazos",
    subtitle: "Bíceps, tríceps y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"assets/guia-curl-polea.jpg","note":"Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.","body":false,"video":"https://www.youtube.com/watch?v=vd7yyKVcjXw","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"triceps-polea","name":"Extensión de tríceps en polea","image":"assets/guia-triceps-polea.jpg","note":"Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.","body":false,"video":"https://www.youtube.com/watch?v=hkDgozYBKpw","blocks":[{"type":"Accesorio","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]},
      {"id":"predicador-unilateral","name":"Curl de bíceps predicador unilateral","image":"assets/guia-predicador-unilateral.jpg","note":"Haz las repeticiones por brazo y registra los kg de la mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=2o7eZf_aF3A","blocks":[{"type":"Accesorio","sets":3,"reps":"10–12"}],"targetRir":["2","2","2"]},
      {"id":"triceps-polea-sobre-cabeza","name":"Extensión de tríceps en polea sobre la cabeza","image":"assets/guia-triceps-polea-sobre-cabeza.jpg","note":"Mantén los codos estables y controla el regreso de la cuerda.","body":false,"video":"https://www.youtube.com/watch?v=NJScewjG7AI","blocks":[{"type":"Accesorio","sets":3,"reps":"12–15"}],"targetRir":["2","2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"assets/guia-crunch-suelo.jpg","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"https://www.youtube.com/watch?v=shX_Ux6MxvI","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
];

// Revision 5 before the chest/back and arms update.
const LEGACY_LEG_RPE_ROUTINE = [
  {
    name: "Pierna Anterior",
    subtitle: "Cuádriceps, gemelos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-libre","name":"Sentadilla libre con barra","image":"assets/guia-sentadilla-libre.jpg","note":"Baja en 3 segundos, cambia de dirección sin pausa y sube con intención rápida y control. Haz las series de aproximación antes de las 4 de trabajo.","body":false,"video":"https://www.youtube.com/watch?v=vaMYBmJH-tw","intensity":"RPE","tempo":"3-0-0","blocks":[{"type":"Básico","sets":4,"reps":"6"}],"targetRir":["3","3","3","3"]},
      {"id":"leg-extension","name":"Extensión de cuádriceps","image":"assets/guia-leg-extension.jpg","note":"Controla la bajada. La última repetición debe salir completa y con buena técnica.","body":false,"video":"https://www.youtube.com/watch?v=i1m7xGSpPbg","intensity":"RPE","blocks":[{"type":"Accesorio","sets":4,"reps":"10"}],"targetRir":["0","0","0","0"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"assets/guia-gemelos-maquina.jpg","note":"Pausa un instante abajo y sube sin rebote.","body":false,"video":"https://www.youtube.com/watch?v=Lqpb-IiSFC4","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["","",""]},
      {"id":"crunch-maquina","name":"Crunch abdominal en máquina","image":"assets/guia-crunch-maquina.jpg","note":"Acerca las costillas a la pelvis y vuelve con control. Conserva el recorrido en la última repetición.","body":false,"video":"https://www.youtube.com/watch?v=yH2cFvR0VFI","intensity":"RPE","blocks":[{"type":"Abdominales","sets":3,"reps":"10"}],"targetRir":["0","0","0"]}
    ],
  },
  {
    name: "Superior A",
    subtitle: "Pecho, espalda y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"assets/guia-press-banca.jpg","note":"Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Para con unas 2 repeticiones en reserva. Para los back off, elige una carga que te permita hacer 8–12 repeticiones controladas a RIR 3.","body":false,"video":"https://www.youtube.com/watch?v=xstC9ON1a9w","blocks":[{"type":"Serie Bilbo","sets":1,"reps":"15–50"},{"type":"Back off","sets":2,"reps":"8–12"}],"targetRir":["2","3","3"]},
      {"id":"press-inclinado-mancuernas","name":"Press inclinado con mancuernas","image":"assets/guia-press-inclinado-mancuernas.jpg","note":"Controla la bajada y registra los kg de cada mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=IP4oeKh1Sd4","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"peck","name":"Pec deck","image":"assets/guia-peck.jpg","note":"","body":false,"video":"https://www.youtube.com/watch?v=wsNAD1BpiaE","blocks":[{"type":"Accesorio","sets":2,"reps":"12–15"}],"targetRir":["2","2"]},
      {"id":"remo-polea-baja","name":"Remo sentado en polea baja","image":"assets/guia-remo-polea-baja.jpg","note":"Lleva los codos hacia atrás sin balancear el torso.","body":false,"video":"https://www.youtube.com/watch?v=vwHG9Jfu4sw","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"jalon","name":"Jalón al pecho en polea alta","image":"assets/guia-jalon.jpg","note":"Baja el agarre hacia la parte alta del pecho con el torso estable.","body":false,"video":"https://www.youtube.com/watch?v=7JnP8dFbS14","blocks":[{"type":"Básico","sets":3,"reps":"8–12"}],"targetRir":["2","2","2"]},
      {"id":"remo-al-pecho","name":"Remo al pecho en polea","image":"assets/guia-remo-al-pecho.jpg","note":"Lleva el agarre hacia la parte alta del pecho con los codos abiertos.","body":false,"video":"https://www.youtube.com/watch?v=ELwKZR6-qXE","blocks":[{"type":"Accesorio","sets":2,"reps":"10–12"}],"targetRir":["2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"assets/guia-crunch-suelo.jpg","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"https://www.youtube.com/watch?v=shX_Ux6MxvI","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Pierna Posterior",
    subtitle: "Isquiotibiales, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"peso-muerto-rumano","name":"Peso muerto rumano con barra","image":"assets/guia-peso-muerto-rumano.jpg","note":"Lleva la cadera hacia atrás con las rodillas levemente flexionadas. Mantén la barra cerca del cuerpo y detén la bajada donde aún puedas mantener la espalda neutra.","body":false,"video":"https://www.youtube.com/watch?v=ZEnWV4kguKc","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"8"}],"targetRir":["3","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"assets/guia-hip-thrust.jpg","note":"Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"https://www.youtube.com/watch?v=zbcGIPsNO6g","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/guia-leg-curl.jpg","note":"Alinea la rodilla con el eje del equipo y controla el regreso.","body":false,"video":"https://www.youtube.com/watch?v=0RBoeJ5lN3Y","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"assets/guia-crunch-inverso.jpg","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"https://www.youtube.com/watch?v=Bf_Bxev3epc","intensity":"RPE","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Brazos",
    subtitle: "Bíceps, tríceps y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"assets/guia-curl-polea.jpg","note":"Referencia previa: 54 kg × 12 en tu polea. Mantén los codos estables.","body":false,"video":"https://www.youtube.com/watch?v=vd7yyKVcjXw","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"triceps-polea","name":"Extensión de tríceps en polea","image":"assets/guia-triceps-polea.jpg","note":"Carga anterior por confirmar: unos 64 kg. Anota el peso real y mantén los codos cerca del cuerpo.","body":false,"video":"https://www.youtube.com/watch?v=hkDgozYBKpw","blocks":[{"type":"Accesorio","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]},
      {"id":"predicador-unilateral","name":"Curl de bíceps predicador unilateral","image":"assets/guia-predicador-unilateral.jpg","note":"Haz las repeticiones por brazo y registra los kg de la mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=2o7eZf_aF3A","blocks":[{"type":"Accesorio","sets":3,"reps":"10–12"}],"targetRir":["2","2","2"]},
      {"id":"triceps-polea-sobre-cabeza","name":"Extensión de tríceps en polea sobre la cabeza","image":"assets/guia-triceps-polea-sobre-cabeza.jpg","note":"Mantén los codos estables y controla el regreso de la cuerda.","body":false,"video":"https://www.youtube.com/watch?v=NJScewjG7AI","blocks":[{"type":"Accesorio","sets":3,"reps":"12–15"}],"targetRir":["2","2","2"]},
      {"id":"crunch-suelo","name":"Crunch en suelo","image":"assets/guia-crunch-suelo.jpg","note":"Acerca las costillas a la pelvis sin tirar del cuello.","body":true,"video":"https://www.youtube.com/watch?v=shX_Ux6MxvI","blocks":[{"type":"Abdominales","sets":2,"reps":"12–15"}],"targetRir":["2","2"]}
    ],
  },
];

// Revision 6 before the RPE 10 prescription.
const LEGACY_TORSO_ROUTINE = [
  {
    name: "Pierna Anterior",
    subtitle: "Cuádriceps, gemelos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-libre","name":"Sentadilla libre con barra","image":"assets/guia-sentadilla-libre.jpg","note":"Baja en 3 segundos, cambia de dirección sin pausa y sube con intención rápida y control. Haz las series de aproximación antes de las 4 de trabajo.","body":false,"video":"https://www.youtube.com/watch?v=-bJIpOq-LWk","intensity":"RPE","tempo":"3-0-0","blocks":[{"type":"Básico","sets":4,"reps":"6"}],"targetRir":["3","3","3","3"]},
      {"id":"leg-extension","name":"Extensión de cuádriceps","image":"assets/guia-leg-extension.jpg","note":"Controla la bajada. La última repetición debe salir completa y con buena técnica.","body":false,"video":"https://www.youtube.com/watch?v=i1m7xGSpPbg","intensity":"RPE","blocks":[{"type":"Accesorio","sets":4,"reps":"10"}],"targetRir":["0","0","0","0"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"assets/guia-gemelos-maquina.jpg","note":"Pausa un instante abajo y sube sin rebote.","body":false,"video":"https://www.youtube.com/shorts/JfkckK_3KbE","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"crunch-maquina","name":"Crunch abdominal en máquina","image":"assets/guia-crunch-maquina.jpg","note":"Acerca las costillas a la pelvis y vuelve con control. Conserva el recorrido en la última repetición.","body":false,"video":"https://www.youtube.com/watch?v=yH2cFvR0VFI","intensity":"RPE","blocks":[{"type":"Abdominales","sets":3,"reps":"10"}],"targetRir":["0","0","0"]}
    ],
  },
  {
    name: "Pecho y espalda",
    subtitle: "Tres ejercicios de pecho y tres de espalda",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"assets/guia-press-banca.jpg","note":"Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Termina a RPE 8. Para los back off, elige una carga que permita 8–12 repeticiones controladas a RPE 7.","body":false,"video":"https://www.youtube.com/shorts/xstC9ON1a9w","intensity":"RPE","blocks":[{"type":"Serie Bilbo","sets":1,"reps":"15–50"},{"type":"Back off","sets":2,"reps":"8–12"}],"targetRir":["2","3","3"]},
      {"id":"peck","name":"Pec deck","image":"assets/guia-peck.jpg","note":"Mantén la espalda apoyada en el respaldo y acerca los brazos con control.","body":false,"video":"https://www.youtube.com/shorts/kCAHRMkdGHU","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"press-pecho-maquina","name":"Press de pecho en máquina","image":"assets/guia-press-pecho-maquina.jpg","note":"Ajusta el asiento para que las manillas queden a la altura del pecho.","body":false,"video":"https://www.youtube.com/shorts/8QkGkAEMMls","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"remo-t","name":"Remo T con pecho apoyado","image":"assets/guia-remo-t.jpg","note":"Mantén el pecho contra el apoyo y lleva los codos hacia atrás.","body":false,"video":"https://www.youtube.com/shorts/Mlr-Lx-10HQ","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"jalon","name":"Jalón al pecho con agarre amplio","image":"assets/guia-jalon.jpg","note":"Baja la barra hacia la parte alta del pecho con el torso estable.","body":false,"video":"https://www.youtube.com/shorts/02Qci1-0Aao","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"remo-unilateral-maquina","name":"Remo unilateral en máquina","image":"assets/guia-remo-unilateral-maquina.jpg","note":"Completa las repeticiones por lado y registra la carga de cada brazo. Evita girar el torso.","body":false,"video":"https://www.youtube.com/shorts/aQDXGq-bA5k","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"12"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Pierna Posterior",
    subtitle: "Isquiotibiales, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"peso-muerto-rumano","name":"Peso muerto rumano con barra","image":"assets/guia-peso-muerto-rumano.jpg","note":"Lleva la cadera hacia atrás con las rodillas levemente flexionadas. Mantén la barra cerca del cuerpo y detén la bajada donde aún puedas mantener la espalda neutra.","body":false,"video":"https://www.youtube.com/watch?v=7GyrFPXTsMI","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"8"}],"targetRir":["3","3","3"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"assets/guia-hip-thrust.jpg","note":"Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"https://www.youtube.com/shorts/-1cAnwFNBLg","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/guia-leg-curl.jpg","note":"Alinea la rodilla con el eje del equipo y controla el regreso.","body":false,"video":"https://www.youtube.com/shorts/0RBoeJ5lN3Y","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"assets/guia-crunch-inverso.jpg","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"https://www.youtube.com/shorts/T6JlunpFa8g","intensity":"RPE","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["2","2"]}
    ],
  },
  {
    name: "Brazos",
    subtitle: "Hombros, bíceps, tríceps y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-militar-barra","name":"Press militar con barra","image":"assets/guia-press-militar-barra.jpg","note":"De pie, mantén el abdomen firme y evita arquear la zona lumbar.","body":false,"video":"https://www.youtube.com/shorts/afR3tPH6y_g","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"8"}],"targetRir":["3","3","3"]},
      {"id":"predicador-unilateral","name":"Curl de bíceps predicador unilateral con mancuerna","image":"assets/guia-predicador-unilateral.jpg","note":"Haz las repeticiones por brazo. Mantén el brazo apoyado en el banco y registra los kg de la mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=2o7eZf_aF3A","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["2","2","2"]},
      {"id":"triceps-barra-amplia","name":"Extensión de tríceps en polea con barra amplia","image":"assets/guia-triceps-barra-amplia.jpg","note":"Usa una barra recta larga y un agarre cómodo, alrededor del ancho de los hombros. Mantén los codos estables.","body":false,"video":"https://www.youtube.com/watch?v=iSpkJcw7BO8","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"assets/guia-curl-polea.jpg","note":"Mantén los codos cerca del torso y controla la bajada.","body":false,"video":"https://www.youtube.com/watch?v=SoWexRDQiA8","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["2","2","2"]},
      {"id":"press-frances-z","name":"Press francés tumbado con barra Z","image":"assets/guia-press-frances-z.jpg","note":"Acostado en un banco plano, flexiona los codos para bajar la barra con control y extiéndelos para subir.","body":false,"video":"https://www.youtube.com/watch?v=_n194KVOxLU","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"10"}],"targetRir":["2","2"]},
      {"id":"rodillas-fondera","name":"Elevación de rodillas en fondera","image":"assets/guia-rodillas-fondera.jpg","note":"Apoya los antebrazos y eleva las rodillas sin balancearte. Acerca la pelvis a las costillas al final.","body":true,"video":"https://www.youtube.com/shorts/3YOazoxQqYs","intensity":"RPE","blocks":[{"type":"Abdominales","sets":3,"reps":"10–15"}],"targetRir":["2","2","2"]}
    ],
  },
];

// Revision 7 before adding machine adduction and abduction.
const LEGACY_RPE10_ROUTINE = [
  {
    name: "Pierna Anterior",
    subtitle: "Cuádriceps, gemelos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"sentadilla-libre","name":"Sentadilla libre con barra","image":"assets/guia-sentadilla-libre.jpg","note":"Baja en 3 segundos, cambia de dirección sin pausa y sube con intención rápida y control. Haz las series de aproximación antes de las 4 de trabajo.","body":false,"video":"https://www.youtube.com/watch?v=-bJIpOq-LWk","intensity":"RPE","tempo":"3-0-0","blocks":[{"type":"Básico","sets":4,"reps":"6"}],"targetRir":["3","3","3","3"]},
      {"id":"leg-extension","name":"Extensión de cuádriceps","image":"assets/guia-leg-extension.jpg","note":"Controla la bajada. La última repetición debe salir completa y con buena técnica.","body":false,"video":"https://www.youtube.com/watch?v=i1m7xGSpPbg","intensity":"RPE","blocks":[{"type":"Accesorio","sets":4,"reps":"10"}],"targetRir":["0","0","0","0"]},
      {"id":"gemelos-maquina","name":"Elevación de gemelos en máquina","image":"assets/guia-gemelos-maquina.jpg","note":"Pausa un instante abajo y sube sin rebote.","body":false,"video":"https://www.youtube.com/shorts/JfkckK_3KbE","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"crunch-maquina","name":"Crunch abdominal en máquina","image":"assets/guia-crunch-maquina.jpg","note":"Acerca las costillas a la pelvis y vuelve con control. Conserva el recorrido en la última repetición.","body":false,"video":"https://www.youtube.com/watch?v=yH2cFvR0VFI","intensity":"RPE","blocks":[{"type":"Abdominales","sets":3,"reps":"10"}],"targetRir":["0","0","0"]}
    ],
  },
  {
    name: "Pecho y espalda",
    subtitle: "Tres ejercicios de pecho y tres de espalda",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-banca","name":"Press banca con barra","image":"assets/guia-press-banca.jpg","note":"Después de calentar, haz la serie Bilbo con alrededor del 50 % de tu 1RM estimado. Baja con control y sube con intención rápida. Termina a RPE 8. Para los back off, elige una carga que permita 8–12 repeticiones controladas a RPE 7.","body":false,"video":"https://www.youtube.com/shorts/xstC9ON1a9w","intensity":"RPE","blocks":[{"type":"Serie Bilbo","sets":1,"reps":"15–50"},{"type":"Back off","sets":2,"reps":"8–12"}],"targetRir":["2","3","3"]},
      {"id":"peck","name":"Pec deck","image":"assets/guia-peck.jpg","note":"Mantén la espalda apoyada en el respaldo y acerca los brazos con control.","body":false,"video":"https://www.youtube.com/shorts/kCAHRMkdGHU","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["0","0","0"]},
      {"id":"press-pecho-maquina","name":"Press de pecho en máquina","image":"assets/guia-press-pecho-maquina.jpg","note":"Ajusta el asiento para que las manillas queden a la altura del pecho.","body":false,"video":"https://www.youtube.com/shorts/8QkGkAEMMls","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"remo-t","name":"Remo T con pecho apoyado","image":"assets/guia-remo-t.jpg","note":"Mantén el pecho contra el apoyo y lleva los codos hacia atrás.","body":false,"video":"https://www.youtube.com/shorts/Mlr-Lx-10HQ","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"jalon","name":"Jalón al pecho con agarre amplio","image":"assets/guia-jalon.jpg","note":"Baja la barra hacia la parte alta del pecho con el torso estable.","body":false,"video":"https://www.youtube.com/shorts/02Qci1-0Aao","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"remo-unilateral-maquina","name":"Remo unilateral en máquina","image":"assets/guia-remo-unilateral-maquina.jpg","note":"Completa las repeticiones por lado y registra la carga de cada brazo. Evita girar el torso.","body":false,"video":"https://www.youtube.com/shorts/aQDXGq-bA5k","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"12"}],"targetRir":["0","0"]}
    ],
  },
  {
    name: "Pierna Posterior",
    subtitle: "Isquiotibiales, glúteos y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"peso-muerto-rumano","name":"Peso muerto rumano con barra","image":"assets/guia-peso-muerto-rumano.jpg","note":"Lleva la cadera hacia atrás con las rodillas levemente flexionadas. Mantén la barra cerca del cuerpo y detén la bajada donde aún puedas mantener la espalda neutra.","body":false,"video":"https://www.youtube.com/watch?v=7GyrFPXTsMI","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"8"}],"targetRir":["0","0","0"]},
      {"id":"hip-thrust","name":"Hip thrust","image":"assets/guia-hip-thrust.jpg","note":"Haz una pausa breve arriba con la pelvis estable.","body":false,"video":"https://www.youtube.com/shorts/-1cAnwFNBLg","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"leg-curl","name":"Curl femoral","image":"assets/guia-leg-curl.jpg","note":"Alinea la rodilla con el eje del equipo y controla el regreso.","body":false,"video":"https://www.youtube.com/shorts/0RBoeJ5lN3Y","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"crunch-inverso","name":"Crunch inverso","image":"assets/guia-crunch-inverso.jpg","note":"Eleva la pelvis sin balancear las piernas.","body":true,"video":"https://www.youtube.com/shorts/T6JlunpFa8g","intensity":"RPE","blocks":[{"type":"Abdominales","sets":2,"reps":"10–15"}],"targetRir":["0","0"]}
    ],
  },
  {
    name: "Brazos",
    subtitle: "Hombros, bíceps, tríceps y abdominales",
    cardioMinutes: 20,
    exercises: [
      {"id":"press-militar-barra","name":"Press militar con barra","image":"assets/guia-press-militar-barra.jpg","note":"De pie, mantén el abdomen firme y evita arquear la zona lumbar.","body":false,"video":"https://www.youtube.com/shorts/afR3tPH6y_g","intensity":"RPE","blocks":[{"type":"Básico","sets":3,"reps":"8"}],"targetRir":["0","0","0"]},
      {"id":"predicador-unilateral","name":"Curl de bíceps predicador unilateral con mancuerna","image":"assets/guia-predicador-unilateral.jpg","note":"Haz las repeticiones por brazo. Mantén el brazo apoyado en el banco y registra los kg de la mancuerna.","body":false,"video":"https://www.youtube.com/watch?v=2o7eZf_aF3A","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"10"}],"targetRir":["0","0","0"]},
      {"id":"triceps-barra-amplia","name":"Extensión de tríceps en polea con barra amplia","image":"assets/guia-triceps-barra-amplia.jpg","note":"Usa una barra recta larga y un agarre cómodo, alrededor del ancho de los hombros. Mantén los codos estables.","body":false,"video":"https://www.youtube.com/watch?v=iSpkJcw7BO8","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["0","0","0"]},
      {"id":"curl-polea","name":"Curl de bíceps en polea","image":"assets/guia-curl-polea.jpg","note":"Mantén los codos cerca del torso y controla la bajada.","body":false,"video":"https://www.youtube.com/watch?v=SoWexRDQiA8","intensity":"RPE","blocks":[{"type":"Accesorio","sets":3,"reps":"12"}],"targetRir":["0","0","0"]},
      {"id":"press-frances-z","name":"Press francés tumbado con barra Z","image":"assets/guia-press-frances-z.jpg","note":"Acostado en un banco plano, flexiona los codos para bajar la barra con control y extiéndelos para subir.","body":false,"video":"https://www.youtube.com/watch?v=_n194KVOxLU","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"10"}],"targetRir":["0","0"]},
      {"id":"rodillas-fondera","name":"Elevación de rodillas en fondera","image":"assets/guia-rodillas-fondera.jpg","note":"Apoya los antebrazos y eleva las rodillas sin balancearte. Acerca la pelvis a las costillas al final.","body":true,"video":"https://www.youtube.com/shorts/3YOazoxQqYs","intensity":"RPE","blocks":[{"type":"Abdominales","sets":3,"reps":"10–15"}],"targetRir":["0","0","0"]}
    ],
  },
];

// Revision 8 added one machine exercise to each revision 7 leg day.
const LEGACY_HIP_ROUTINE = LEGACY_RPE10_ROUTINE.map((day, index) => {
  if (index === 0) return {
    ...day,
    subtitle: "Cuádriceps, aductores, gemelos y abdominales",
    exercises: [
      ...day.exercises.slice(0, 3),
      {"id":"aductores","name":"Aducción de cadera en máquina","image":"assets/guia-aductores.jpg","note":"Junta las piernas con control y mantén la espalda apoyada.","body":false,"video":"https://www.youtube.com/watch?v=CjAVezAggkI","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["0","0"]},
      ...day.exercises.slice(3),
    ],
  };
  if (index === 2) return {
    ...day,
    subtitle: "Isquiotibiales, glúteos y abdominales",
    exercises: [
      ...day.exercises.slice(0, 3),
      {"id":"abduccion-cadera","name":"Abducción de cadera en máquina","image":"assets/guia-abduccion-cadera.jpg","note":"Separa las rodillas con control y mantén la pelvis estable.","body":false,"video":"https://www.youtube.com/watch?v=swIORfJT2k4","intensity":"RPE","blocks":[{"type":"Accesorio","sets":2,"reps":"12–20"}],"targetRir":["0","0"]},
      ...day.exercises.slice(3),
    ],
  };
  return day;
});
