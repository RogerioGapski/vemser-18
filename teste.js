const notas = [7, 4, 9, 5, 10, 6, 3];
const aprovados = [];

for(let i = 0; i < notas.length; i++){
    if(notas[i] >= 7)
        aprovados.push(notas[i]);
};

console.log("Notas: " + notas);
console.log("Aprovados: " + aprovados);