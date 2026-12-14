
// Primera sala del juego de escape

// OBJETO DE LA PRIMERA SALA

const sala1 = {

    nombre: "La habitación cerrada",

    descripcion: "Te encuentras en una habitación cerrada. Necesitas encontrar la forma de escapar.",

    abierta: false,

    intentos: 3,

    puerta: {

        material: "metal",

        bloqueada: true,

        codigo: "1234",

        // Método del objeto
        mostrarEstado() {

            if (this.bloqueada) {

                return "La puerta está bloqueada";

            } else {

                return "La puerta está abierta";

            }

        }

    }

};


// MOSTRAR INFORMACIÓN DEL OBJETO

console.log(sala1);

console.log(sala1.puerta.material);

console.log(sala1.puerta.bloqueada);

console.log(sala1.puerta.codigo);

console.log(sala1.puerta.mostrarEstado());


// CLONACIÓN SUPERFICIAL CON OBJECT.ASSIGN

const copiaSala1 = Object.assign({}, sala1);

console.log("¿Comparten la misma puerta?", sala1.puerta === copiaSala1.puerta);

// Modificar la puerta de la copia
copiaSala1.puerta.bloqueada = false;

console.log("Puerta del objeto original:", sala1.puerta.mostrarEstado());

console.log("Puerta del objeto copiado:", copiaSala1.puerta.mostrarEstado());


// CLONACIÓN PROFUNDA CON STRUCTUREDCLONE

// Creamos un objeto con los datos de la sala.
// No incluimos funciones porque structuredClone no clona funciones.

const datosSala1 = {

    nombre: sala1.nombre,

    descripcion: sala1.descripcion,

    abierta: sala1.abierta,

    intentos: sala1.intentos,

    puerta: {

        material: sala1.puerta.material,

        bloqueada: sala1.puerta.bloqueada,

        codigo: sala1.puerta.codigo

    }

};


// Crear una copia profunda
const copiaProfundaSala1 = structuredClone(datosSala1);

console.log("¿Comparten la puerta?", datosSala1.puerta === copiaProfundaSala1.puerta);

// Modificar la puerta de la copia profunda
copiaProfundaSala1.puerta.bloqueada = true;

console.log("Puerta original:", datosSala1.puerta.bloqueada);

console.log("Puerta de la copia:", copiaProfundaSala1.puerta.bloqueada);


// RESTABLECER LOS DATOS PARA COMENZAR EL JUEGO

sala1.puerta.bloqueada = true;

sala1.abierta = false;

sala1.intentos = 3;


// ELEMENTOS HTML

const codigoSala1 = document.getElementById("codigoSala1");

const btnComprobarCodigo = document.getElementById("btnComprobarCodigo");

const btnVerPistaSala1 = document.getElementById("btnVerPistaSala1");

const pistaSala1 = document.getElementById("pistaSala1");

const mensajeSala1 = document.getElementById("mensajeSala1");

const resultadoSala1 = document.getElementById("resultadoSala1");


// MOSTRAR LA PISTA

function mostrarPistaSala1() {

    pistaSala1.textContent =
        "El código tiene cuatro cifras y sigue el orden de los números naturales empezando por el 1.";

}


// COMPROBAR EL CÓDIGO

function comprobarCodigo() {

    try {

        const codigoIntroducido = codigoSala1.value.trim();

        if (codigoIntroducido === "") {

            throw new Error("Debes introducir un código.");

        }

        if (codigoIntroducido === sala1.puerta.codigo) {

            sala1.puerta.bloqueada = false;

            sala1.abierta = true;

            resultadoSala1.textContent =
                "¡Correcto! Has abierto la primera sala.";

            mensajeSala1.textContent =
                "¡Enhorabuena! Has superado la Sala 1.";

            btnComprobarCodigo.disabled = true;

            codigoSala1.disabled = true;

            btnVerPistaSala1.disabled = true;

            console.log("Sala 1 completada.");

            console.log(sala1.puerta.mostrarEstado());

            // Mostrar la segunda sala
            document.getElementById("sala1").hidden = true;

            document.getElementById("sala2").hidden = false;

        } else {

            sala1.intentos--;

            mensajeSala1.textContent =
                "Código incorrecto. Te quedan " + sala1.intentos + " intentos.";

            resultadoSala1.textContent = "";

            if (sala1.intentos === 0) {

                resultadoSala1.textContent =
                    "Has agotado todos los intentos. La sala sigue cerrada.";

                btnComprobarCodigo.disabled = true;

                codigoSala1.disabled = true;

            }

        }

    } catch (error) {

        resultadoSala1.textContent = error.message;

        console.log("Error:", error.message);

    }

}


// ACTIVAR LOS BOTONES

btnComprobarCodigo.addEventListener("click", comprobarCodigo);

btnVerPistaSala1.addEventListener("click", mostrarPistaSala1);
