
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


// COMMIT 9: MÉTODOS DE ARRAYS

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


// COMMIT 10: MAP Y SET PARA ALMACENAR PISTAS

// Crear un Map para guardar las pistas de la sala
const pistas = new Map();

// Añadir pistas al Map mediante set()
pistas.set("caja", "El código tiene cuatro cifras.");
pistas.set("cuadro", "La primera cifra es un 1.");
pistas.set("mesa", "La última cifra es un 4.");

// Consultar una pista mediante get()
console.log("Pista de la caja:");
console.log(pistas.get("caja"));

// Mostrar todas las pistas guardadas
console.log("Todas las pistas:");
console.log(pistas);


// Crear un Set para guardar las pistas descubiertas
const pistasDescubiertas = new Set();

// Añadir pistas descubiertas mediante add()
pistasDescubiertas.add("caja");
pistasDescubiertas.add("cuadro");

// Comprobar si una pista ya ha sido descubierta mediante has()
console.log("¿He descubierto la pista de la caja?");
console.log(pistasDescubiertas.has("caja"));

console.log("¿He descubierto la pista de la mesa?");
console.log(pistasDescubiertas.has("mesa"));

// Mostrar las pistas que ya hemos descubierto
console.log("Pistas descubiertas:");
console.log(pistasDescubiertas);
