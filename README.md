# Práctica 4 - DWEC

## Juego de escape

El objetivo de esta práctica es desarrollar un juego de escape con tres salas, en las que será necesario resolver diferentes retos utilizando los contenidos de JavaScript de la Unidad 4.

## Objetivos

- Trabajar con objetos y sus propiedades.
- Utilizar referencias, copias y clonación de objetos.
- Practicar métodos de Arrays.
- Utilizar Map y Set.
- Aplicar Spread y desestructuración.
- Trabajar con clases, herencia y módulos.
- Controlar errores y excepciones.

## Estructura del proyecto

- `index.html`: página principal del juego.
- `css/`: hojas de estilo.
- `js/`: archivos JavaScript.
- `js/salas/`: archivos correspondientes a las tres salas del juego.

## Progreso

### Commit 1
- Creada la estructura inicial del proyecto.
- Creado el archivo HTML principal.
- Creados los archivos CSS y JavaScript iniciales.

### Commit 2
- Creado el primer objeto de la Sala 1.
- Añadidas propiedades con tipos de datos simples.
- Comprobado el objeto desde la consola del navegador.

### Commit 3
- Añadido un objeto anidado dentro del objeto de la Sala 1.
- Incorporadas propiedades para representar la puerta de la habitación.
- Practicado el acceso a propiedades de objetos anidados mediante la notación de punto.

### Commit 4
- Añadido un método al objeto puerta para consultar su estado.
- Introducido el uso de la palabra clave `this`.
- Practicada la llamada a métodos de objetos.
  
### Commit 5
- Añadida la clonación del objeto de la Sala 1 mediante `Object.assign()`.
- Creada una copia del objeto original.
- Comprobado que modificar una propiedad simple de la copia no modifica la misma propiedad del objeto original.

### Commit 6
- Comprobadas las referencias de objetos mediante el operador `===`.
- Practicada la modificación de una propiedad de un objeto anidado.
- Comprobado que `Object.assign()` realiza una copia superficial y mantiene las referencias de los objetos anidados.

### Commit 7
- Introducida la clonación profunda mediante `structuredClone()`.
- Creada una copia independiente de un objeto con propiedades anidadas.
- Comparadas las diferencias entre la copia superficial y la copia profunda.
- Comprobado que modificar el objeto anidado de la copia profunda no modifica el original.

### Commit 8
- Añadida la lógica para resolver el reto de la primera sala.
- Incorporada la comprobación del código de la puerta.
- Añadido un sistema de tres intentos.
- Introducido el control de excepciones mediante try...catch.
- Implementada la apertura de la primera sala al introducir el código correcto.
- Añadida la interacción con el usuario mediante un botón y prompt().

### Commit 9
- Añadido un array con los retos de la segunda sala.
- Utilizado el método filter() para obtener los retos pendientes.
- Utilizado el método map() para obtener las preguntas.
- Utilizado el método find() para localizar un reto por su identificador.

### Commit 10
- Creado un Map para almacenar las pistas de la segunda sala.
- Utilizados set() y get() para añadir y consultar pistas.
- Creado un Set para almacenar las pistas consultadas.
- Utilizados add() y has() para registrar y comprobar las pistas consultadas.
- Utilizado spread para copiar el array de retos.
- Utilizada la desestructuración para extraer propiedades de un objeto.
- Utilizado Array.from() para convertir las claves y valores del Map en arrays.

### Commit 11
- Creada la interfaz visual de la segunda sala.
- Conectada la segunda sala con la resolución de la primera.
- Añadida la interacción para resolver tres retos matemáticos.
- Utilizado Map para almacenar las pistas de cada reto.
- Mantenido el seguimiento de los retos completados mediante el propio array.
- Actualizado el progreso de los retos resueltos.
- Añadida la posibilidad de consultar pistas.

### Commit 12
- Creada la tercera sala del juego.
- Creada la clase Sala y la clase SalaFinal.
- Aplicada la herencia mediante extends y super().
- Añadida una propiedad privada para almacenar el código secreto.
- Añadida una propiedad estática para controlar los intentos.
- Creado un método estático.
- Implementada la comprobación del código final.
- Conectada la tercera sala con la segunda.

### Commit 13
- Creada la carpeta clases para organizar las clases del juego.
- Separada la clase Sala en su propio módulo.
- Separada la clase SalaFinal en otro módulo.
- Utilizado export para exportar las clases.
- Utilizado import para importar las clases.
- Configurado sala3.js como módulo JavaScript mediante type="module".

### Commit 14
- Mejorada la interfaz de la primera sala.
- Sustituido el cuadro de diálogo prompt() por un campo de texto.
- Añadida una pista para descubrir el código de la primera sala.
- Añadida una pista para descubrir el código de la tercera sala.
- Mantenidos los tres retos matemáticos y las pistas de la segunda sala.
- Añadido el control de excepciones mediante try/catch.
- Mejorados los mensajes de finalización del juego.
- Comprobado el funcionamiento de las tres salas.

### Commit 15
- Adaptado el uso de Set para registrar las pistas consultadas.
- Añadida una pantalla final independiente al completar el juego.
- Mejorada la experiencia de finalización de la tercera sala.
