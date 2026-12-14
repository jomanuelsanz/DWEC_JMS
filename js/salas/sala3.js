
// Tercera sala del juego de escape

// Importar la clase SalaFinal desde su módulo
import { SalaFinal } from "../clases/SalaFinal.js";


// CREAR EL OBJETO DE LA TERCERA SALA

const salaFinal = new SalaFinal(
    "La última puerta",
    "Introduce el código secreto para escapar.",
    "2026"
);

console.log(salaFinal.mostrarInformacion());

console.log("Intentos máximos:");

console.log(SalaFinal.obtenerIntentosMaximos());


// ELEMENTOS HTML

const codigoSala3 = document.getElementById("codigoSala3");

const btnComprobarSala3 = document.getElementById("btnComprobarSala3");

const btnVerPistaSala3 = document.getElementById("btnVerPistaSala3");

const pistaSala3 = document.getElementById("pistaSala3");

const mensajeSala3 = document.getElementById("mensajeSala3");


// MOSTRAR LA PISTA

function mostrarPistaSala3() {

    pistaSala3.textContent =
        "El código corresponde al año actual.";

}


// COMPROBAR EL CÓDIGO FINAL

function comprobarCodigoFinal() {

    try {

        const codigoIntroducido = codigoSala3.value.trim();

        if (codigoIntroducido === "") {

            throw new Error("Debes introducir un código.");

        }

        const resultado = salaFinal.comprobarCodigo(codigoIntroducido);

        if (resultado === "correcto") {

            // Desactivar los elementos de la tercera sala
            btnComprobarSala3.disabled = true;

            btnVerPistaSala3.disabled = true;

            codigoSala3.disabled = true;

            console.log("Juego completado.");

            // Ocultar la tercera sala y mostrar la pantalla final
            document.getElementById("sala3").hidden = true;

            document.getElementById("finalJuego").hidden = false;

        } else if (resultado === "agotado") {

            mensajeSala3.textContent =
                "Has agotado todos los intentos. No has conseguido escapar.";

            btnComprobarSala3.disabled = true;

            codigoSala3.disabled = true;

        } else {

            mensajeSala3.textContent =
                "Código incorrecto. Te quedan " + salaFinal.intentos + " intentos.";

        }

    } catch (error) {

        mensajeSala3.textContent = error.message;

        console.log("Error:", error.message);

    }

}


// ACTIVAR LOS BOTONES

btnComprobarSala3.addEventListener("click", comprobarCodigoFinal);

btnVerPistaSala3.addEventListener("click", mostrarPistaSala3);
