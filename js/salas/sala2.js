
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


// MÉTODOS DE ARRAYS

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


// MAP Y SET PARA ALMACENAR PISTAS

// Crear un Map para guardar las pistas de la sala
const pistas = new Map();

pistas.set("caja", "El código tiene cuatro cifras.");
pistas.set("cuadro", "La primera cifra es un 1.");
pistas.set("mesa", "La última cifra es un 4.");

console.log("Pista de la caja:");
console.log(pistas.get("caja"));

console.log("Todas las pistas:");
console.log(pistas);


// Crear un Set para guardar las pistas descubiertas
const pistasDescubiertas = new Set();

pistasDescubiertas.add("caja");
pistasDescubiertas.add("cuadro");

console.log("¿He descubierto la pista de la caja?");
console.log(pistasDescubiertas.has("caja"));

console.log("¿He descubierto la pista de la mesa?");
console.log(pistasDescubiertas.has("mesa"));

console.log("Pistas descubiertas:");
console.log(pistasDescubiertas);


// SPREAD: crear una copia del array de retos
const copiaRetos = [...retos];

console.log("Copia de los retos:");
console.log(copiaRetos);


// DESESTRUCTURACIÓN: extraer propiedades de un reto
const { pregunta, respuesta } = retoEncontrado;

console.log("Pregunta del reto encontrado:");
console.log(pregunta);

console.log("Respuesta del reto encontrado:");
console.log(respuesta);


// ARRAY.FROM: convertir las claves del Map en un array
const nombresPistas = Array.from(pistas.keys());

console.log("Nombres de las pistas:");
console.log(nombresPistas);


// ARRAY.FROM: convertir los valores del Map en un array
const textosPistas = Array.from(pistas.values());

console.log("Textos de las pistas:");
console.log(textosPistas);
