
// Segunda sala del juego de escape


// ARRAY CON LOS RETOS DE LA SEGUNDA SALA

const retos = [

    {
        id: 1,
        pregunta: "¿Cuánto es 5 + 3?",
        respuesta: 8,
        resuelto: false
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

// FILTER: obtener los retos pendientes
const retosPendientes = retos.filter(function(reto) {

    return reto.resuelto === false;

});

console.log("Retos pendientes:", retosPendientes);


// MAP: obtener solamente las preguntas
const preguntas = retos.map(function(reto) {

    return reto.pregunta;

});

console.log("Preguntas:", preguntas);


// FIND: buscar el primer reto
const retoEncontrado = retos.find(function(reto) {

    return reto.id === 1;

});

console.log("Reto encontrado:", retoEncontrado);


// MAP PARA ALMACENAR LAS PISTAS

const pistas = new Map();

pistas.set(1, "La respuesta es mayor que 5.");

pistas.set(2, "La respuesta es un número par.");

pistas.set(3, "La respuesta es el resultado de multiplicar 3 por 3.");


// SET PARA ALMACENAR LOS RETOS RESUELTOS

const retosResueltos = new Set();


// SPREAD: crear una copia del array

const copiaRetos = [...retos];

console.log("Copia de los retos:", copiaRetos);


// SPREAD: crear un nuevo array añadiendo un reto

const nuevosRetos = [...retos, {

    id: 4,
    pregunta: "¿Cuánto es 2 + 2?",
    respuesta: 4,
    resuelto: false

}];

console.log("Nuevo array de retos:", nuevosRetos);


// DESESTRUCTURACIÓN DE ARRAYS

const [primerReto, segundoReto] = retos;

console.log("Primer reto:", primerReto);

console.log("Segundo reto:", segundoReto);


// DESESTRUCTURACIÓN DE OBJETOS

const { pregunta, respuesta } = retoEncontrado;

console.log("Primera pregunta:", pregunta);

console.log("Primera respuesta:", respuesta);


// ARRAY.FROM: convertir claves y valores del Map en arrays

const numerosPistas = Array.from(pistas.keys());

const textosPistas = Array.from(pistas.values());

console.log("Números de las pistas:", numerosPistas);

console.log("Textos de las pistas:", textosPistas);


// ELEMENTOS HTML

const preguntaSala2 = document.getElementById("preguntaSala2");

const respuestaSala2 = document.getElementById("respuestaSala2");

const btnComprobarRespuesta = document.getElementById("btnComprobarRespuesta");

const btnVerPista = document.getElementById("btnVerPista");

const mensajeSala2 = document.getElementById("mensajeSala2");

const progresoSala2 = document.getElementById("progresoSala2");


// RETO ACTUAL

let retoActual = 0;


// MOSTRAR EL RETO

function mostrarReto() {

    if (retoActual < retos.length) {

        preguntaSala2.textContent = retos[retoActual].pregunta;

        respuestaSala2.value = "";

        mensajeSala2.textContent = "";

        progresoSala2.textContent =
            "Retos completados: " + retosResueltos.size + " de " + retos.length;

    } else {

        preguntaSala2.textContent = "¡Has completado la Sala 2!";

        respuestaSala2.hidden = true;

        btnComprobarRespuesta.hidden = true;

        btnVerPista.hidden = true;

        mensajeSala2.textContent =
            "¡Enhorabuena! Has superado los tres retos.";

        progresoSala2.textContent =
            "Retos completados: " + retosResueltos.size + " de " + retos.length;

        console.log("Sala 2 completada.");

        // Pasar a la tercera sala
        document.getElementById("sala2").hidden = true;

        document.getElementById("sala3").hidden = false;

    }

}


// COMPROBAR LA RESPUESTA

function comprobarRespuesta() {

    const valorIntroducido = respuestaSala2.value;

    if (valorIntroducido.trim() === "") {

        mensajeSala2.textContent = "Debes introducir una respuesta.";

        return;

    }

    const respuestaIntroducida = Number(valorIntroducido);

    if (respuestaIntroducida === retos[retoActual].respuesta) {

        // Marcar el reto como resuelto
        retos[retoActual].resuelto = true;

        // Añadir el identificador al Set
        retosResueltos.add(retos[retoActual].id);

        mensajeSala2.textContent =
            "¡Correcto! Has superado este reto.";

        console.log("Retos resueltos:", retosResueltos);

        // Pasar al siguiente reto
        retoActual++;

        mostrarReto();

    } else {

        mensajeSala2.textContent =
            "Respuesta incorrecta. Inténtalo de nuevo.";

    }

}


// MOSTRAR LA PISTA DEL RETO ACTUAL

function mostrarPista() {

    const pista = pistas.get(retos[retoActual].id);

    mensajeSala2.textContent = "Pista: " + pista;

}


// ACTIVAR LOS BOTONES

btnComprobarRespuesta.addEventListener("click", comprobarRespuesta);

btnVerPista.addEventListener("click", mostrarPista);


// MOSTRAR EL PRIMER RETO

mostrarReto();
