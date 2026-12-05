// Primera sala del juego

const sala1 = {
    nombre: "La habitación cerrada",
    descripcion: "Te encuentras en una habitación cerrada. Necesitas encontrar la forma de escapar",
    abierta: false,
    intentos: 3,
    puerta: {
        material: "metal",
        bloqueada: true,
        codigo: "1234",

        // Método dentro del objeto puerta, para consultar el estado 
        mostrarEstado() {
            if (this.bloqueada) {
                return "La puerta está bloqueada";
            } else {
                return "La puerta está abierta";
            }
        }
    }
};

// Mostrar información de la sala
console.log(sala1);

// Mostrar información de la puerta
console.log(sala1.puerta.material);
console.log(sala1.puerta.bloqueada);
console.log(sala1.puerta.codigo);

// Consultar el estado de la puerta (abierta o cerrada)
console.log(sala1.puerta.mostrarEstado());


// Crear copia del objeto sala1
// Object.assign() permite copiar las propiedades de un objeto a otro.
// {} crea un objeto vacío que recibirá las propiedades.
// sala1 es el objeto del que queremos copiar las propiedades.
const copiaSala1 = Object.assign({}, sala1); 

// Modificamos el nombre de la copia
copiaSala1.nombre = "Copia de la habitación";

// Mostrar el objeto original y la copia
console.log("Objeto original:", sala1);
console.log("Objeto copiado:", copiaSala1);
