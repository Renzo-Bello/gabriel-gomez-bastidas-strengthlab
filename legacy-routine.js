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
