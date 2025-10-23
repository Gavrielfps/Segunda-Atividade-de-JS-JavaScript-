let notas = [5.5, 7.0, 8.2, 4.9, 9.5];

const notasMaiores6 = notas.filter(function(nota) {return nota > 6.0});

const notasArrendondadas = notasMaiores6.map(function(nota) {return Math.round(nota)});

console.log("------------------------------------");
console.log("Notas originais: ", notas);
console.log("Notas acima de 6.0: ", notasMaiores6);
console.log("Notas acima de 6.0 arrendondadas: ", notasArrendondadas);
console.log("------------------------------------");