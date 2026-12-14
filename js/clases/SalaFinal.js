
// Importar la clase Sala
import { Sala } from "./Sala.js";


// Clase final que hereda de Sala

export class SalaFinal extends Sala {

    // Propiedad privada
    #codigoSecreto;

    // Propiedad estática
    static intentosMaximos = 3;

    constructor(nombre, descripcion, codigo) {

        // Llamar al constructor de la clase principal
        super(nombre, descripcion);

        this.#codigoSecreto = codigo;

        this.intentos = SalaFinal.intentosMaximos;

    }

    // Método estático
    static obtenerIntentosMaximos() {

        return SalaFinal.intentosMaximos;

    }

    // Comprobar el código introducido
    comprobarCodigo(codigoIntroducido) {

        if (codigoIntroducido === this.#codigoSecreto) {

            return "correcto";

        } else {

            this.intentos--;

            if (this.intentos === 0) {

                return "agotado";

            }

            return "incorrecto";

        }

    }

}
