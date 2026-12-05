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
