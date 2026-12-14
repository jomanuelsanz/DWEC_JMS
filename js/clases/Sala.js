
// Clase principal del juego

export class Sala {

    constructor(nombre, descripcion) {

        this.nombre = nombre;

        this.descripcion = descripcion;

    }

    mostrarInformacion() {

        return this.nombre + ": " + this.descripcion;

    }

}
