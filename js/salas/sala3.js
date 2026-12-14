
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

const mensajeSala3 = document.getElementById("mensajeSala3");


// COMPROBAR EL CÓDIGO FINAL

function comprobarCodigoFinal() {

    const codigoIntroducido = codigoSala3.value.trim();

    if (codigoIntroducido === "") {

        mensajeSala3.textContent = "Debes introducir un código.";

        return;

    }

    const resultado = salaFinal.comprobarCodigo(codigoIntroducido);

    if (resultado === "correcto") {

        mensajeSala3.textContent = "¡Enhorabuena! Has conseguido escapar.";

        btnComprobarSala3.disabled = true;

        console.log("Juego completado.");

    } else if (resultado === "agotado") {

        mensajeSala3.textContent = "Has agotado todos los intentos. No has conseguido escapar.";

        btnComprobarSala3.disabled = true;

    } else {

        mensajeSala3.textContent =
            "Código incorrecto. Te quedan " + salaFinal.intentos + " intentos.";

    }

}


// ACTIVAR EL BOTÓN

btnComprobarSala3.addEventListener("click", comprobarCodigoFinal);
