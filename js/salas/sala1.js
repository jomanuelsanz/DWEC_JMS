
// Primera sala del juego de escape

// Objeto principal de la primera sala
const sala1 = {
    nombre: "La habitación cerrada",
    descripcion: "Te encuentras en una habitación cerrada. Necesitas encontrar la forma de escapar.",
    abierta: false,
    intentos: 3,

    // Objeto anidado que representa la puerta
    puerta: {
        material: "metal",
        bloqueada: true,
        codigo: "1234",

        // Método para consultar el estado de la puerta
        mostrarEstado() {
            if (this.bloqueada) {
                return "La puerta está bloqueada";
            } else {
                return "La puerta está abierta";
            }
        }
    }
};

// Mostrar información del objeto en consola
console.log(sala1);
console.log(sala1.puerta.material);
console.log(sala1.puerta.bloqueada);
console.log(sala1.puerta.codigo);

// Consultar el estado inicial de la puerta
console.log(sala1.puerta.mostrarEstado());


// COMMIT 5: COPIA SUPERFICIAL CON OBJECT.ASSIGN()

// Crear una copia del objeto sala1
const copiaSala1 = Object.assign({}, sala1);

// Modificar el nombre de la copia
copiaSala1.nombre = "Copia de la habitación";

// Comprobar las referencias del objeto anidado
console.log(
    "¿Comparten la misma puerta?",
    sala1.puerta === copiaSala1.puerta
);

// Modificar una propiedad de la puerta desde la copia
copiaSala1.puerta.bloqueada = false;

// Mostrar el estado de la puerta en ambos objetos
console.log("Puerta del objeto original:", sala1.puerta.mostrarEstado());
console.log("Puerta del objeto copiado:", copiaSala1.puerta.mostrarEstado());


// COMMIT 7: COPIA PROFUNDA CON STRUCTUREDCLONE()

// Crear un objeto con los datos de la sala, sin incluir métodos
const datosSala1 = {
    nombre: sala1.nombre,
    puerta: {
        material: sala1.puerta.material,
        bloqueada: sala1.puerta.bloqueada,
        codigo: sala1.puerta.codigo
    }
};

// Crear una copia profunda
const copiaProfundaSala1 = structuredClone(datosSala1);

// Comprobar si comparten el mismo objeto puerta
console.log(
    "¿Comparten la puerta?",
    datosSala1.puerta === copiaProfundaSala1.puerta
);

// Modificar la puerta de la copia profunda
copiaProfundaSala1.puerta.bloqueada = true;

// Mostrar los resultados
console.log("Puerta original:", datosSala1.puerta.bloqueada);
console.log("Puerta de la copia:", copiaProfundaSala1.puerta.bloqueada);


// COMMIT 8: RESOLVER Y ABRIR LA PRIMERA SALA

// Obtener los elementos HTML que vamos a utilizar
const btnComprobarCodigo = document.getElementById("btnComprobarCodigo");
const mensajeSala1 = document.getElementById("mensajeSala1");
const resultadoSala1 = document.getElementById("resultadoSala1");

// Función para comprobar el código de la puerta
function comprobarCodigo() {

    try {

        // Solicitar el código al jugador
        const codigoIntroducido = prompt("Introduce el código de la puerta:");

        // Comprobar si el jugador cancela
        if (codigoIntroducido === null) {
            resultadoSala1.textContent = "Has cancelado el intento.";
            return;
        }

        // Comprobar si el campo está vacío
        if (codigoIntroducido.trim() === "") {
            throw new Error("Debes introducir un código.");
        }

        // Comprobar si el código es correcto
        if (codigoIntroducido === sala1.puerta.codigo) {

            // Abrir la puerta y la sala
            sala1.puerta.bloqueada = false;
            sala1.abierta = true;

            // Mostrar el resultado
            resultadoSala1.textContent = "¡Correcto! Has abierto la primera sala.";
            mensajeSala1.textContent = "¡Enhorabuena! Has superado la Sala 1.";

            // Mostrar la segunda sala
            document.getElementById("sala2").hidden = false;

            // Ocultar la primera sala
            document.getElementById("sala1").hidden = true;

            // Desactivar el botón porque la sala ya está abierta
            btnComprobarCodigo.disabled = true;

            console.log("Sala 1 completada.");

        } else {

            // Restar un intento
            sala1.intentos--;

            // Mostrar los intentos restantes
            mensajeSala1.textContent = "Te quedan " + sala1.intentos + " intentos.";

            // Comprobar si se han agotado los intentos
            if (sala1.intentos === 0) {

                resultadoSala1.textContent = "Has agotado todos los intentos. La sala sigue cerrada.";

                // Desactivar el botón
                btnComprobarCodigo.disabled = true;

            } else {

                resultadoSala1.textContent = "Código incorrecto. Inténtalo de nuevo.";

            }

        }

        // Mostrar el estado actual de la puerta
        console.log(sala1.puerta.mostrarEstado());

    } catch (error) {

        // Controlar los errores y mostrarlos en la página
        resultadoSala1.textContent = error.message;

        console.log("Error:", error.message);

    }

}

// Ejecutar la función cuando se pulse el botón
btnComprobarCodigo.addEventListener("click", comprobarCodigo);
