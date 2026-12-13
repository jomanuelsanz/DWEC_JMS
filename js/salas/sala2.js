// Segunda sala del juego de escape

// Array con los retos de la segunda sala
const retos = [
    {
        id: 1,
        pregunta: "¿Cuánto es 5 + 3?",
        respuesta: 8,
        resuelto: true
    },
    {
        id: 2,
        pregunta: "¿Cuánto es 10 - 4?",
        respuesta: 6,
        resuelto: false
    },
    {
        id: 3,
        pregunta: "¿Cuánto es 3 * 3?",
        respuesta: 9,
        resuelto: false
    }
];


// 1. FILTER: obtener los retos que todavía no están resueltos
const retosPendientes = retos.filter(function(reto) {
    return reto.resuelto === false;
});

console.log("Retos pendientes:");
console.log(retosPendientes);


// 2. MAP: obtener un array que contenga solamente las preguntas
const preguntas = retos.map(function(reto) {
    return reto.pregunta;
});

console.log("Preguntas de los retos:");
console.log(preguntas);


// 3. FIND: buscar un reto concreto por su identificador
const retoEncontrado = retos.find(function(reto) {
    return reto.id === 2;
});

console.log("Reto encontrado:");
console.log(retoEncontrado);