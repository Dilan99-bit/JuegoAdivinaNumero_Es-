// Seleccionar elementos HTML en nuestro JS
const titulo = document.getElementById('titulo');
const parrafo = document.getElementById('parrafo');
const numIntentosHtml = document.getElementById('numIntentos'); // Cambié el nombre para evitar conflictos
const cuadroTexto = document.getElementById('cuadroTexto');
const botonIntentar = document.getElementById('otroIntentar'); // Corregí el espacio en blanco en el HTML original
const botonReiniciar = document.getElementById('reiniciar');
const imagenIA = document.getElementById('imagenIA'); // Referencia a la imagen

// Variables del juego
let numAleatorio;
let intentos = 0; // Contador de intentos realizados
const maxIntentos = 3; // Número máximo de vidas
let juegoTerminado = false; // Bandera para saber si el juego acabó

// Función auxiliar para asignar texto a elementos HTML
function asignarTextoElemento(elemento, texto) {
    elemento.innerText = texto;
}

// Función para generar un número aleatorio entre 1 y 10
function generarNumeroAleatorio() {
    return Math.floor(Math.random() * 10) + 1;
}

// Función para actualizar el contador de intentos en el HTML
function actualizarIntentosHtml() {
    asignarTextoElemento(numIntentosHtml, `Intentos: ${intentos} / ${maxIntentos}`);
}

// Función para limpiar el cuadro de texto
function limpiarCuadroTexto() {
    cuadroTexto.value = '';
    cuadroTexto.focus(); // Pone el foco en el input para volver a escribir
}

// Función para iniciar o reiniciar el estado del juego
function iniciarJuego() {
    // 1. Generar nuevo número secreto
    numAleatorio = generarNumeroAleatorio();
    console.log(`Número secreto : ${numAleatorio}`); // Para depuración

    // 2. Resetear variables
    intentos = 0;
    juegoTerminado = false;

    // 3. Resetear textos e interfaz
    asignarTextoElemento(titulo, "¡Adivina el número secreto!");
    titulo.className = ''; // Quitar clases de sombra (ganado/perdido)
    asignarTextoElemento(parrafo, "Ingresa un número del 1 al 10");
    actualizarIntentosHtml();
    limpiarCuadroTexto();

    // 4. Gestionar botones e imagen
    botonIntentar.removeAttribute('disabled'); // Habilitar "Intentar"
    botonReiniciar.setAttribute('disabled', 'true'); // Deshabilitar "Nuevo juego"
    imagenIA.classList.add('escondido'); // Ocultar imagen de la IA
}

// Función que se ejecuta al presionar "Intentar"
function validarNum() {
    // Si el juego ya terminó, no hacer nada
    if (juegoTerminado) return;

    let numUsuario = parseInt(cuadroTexto.value);

    // 1. Validación de entrada (rango y si es número)
    if (isNaN(numUsuario) || numUsuario < 1 || numUsuario > 10) {
        asignarTextoElemento(titulo, "¡Atención!");
        asignarTextoElemento(parrafo, "Debes ingresar un número válido entre 1 y 10.");
        limpiarCuadroTexto();
        return; // Salir de la función sin contar el intento
    }

    // 2. Incrementar intentos
    intentos++;
    actualizarIntentosHtml();

    // 3. Lógica de adivinanza
    if (numUsuario === numAleatorio) {
        // ¡GANASTE!
        finalizarJuego(true);
    } else {
        // No adivinaste
        if (intentos < maxIntentos) {
            // Aún quedan vidas
            asignarTextoElemento(titulo, "¡Casi!");
            let pista = numUsuario < numAleatorio ? "mayor" : "menor";
            asignarTextoElemento(parrafo, `El número secreto es ${pista} que ${numUsuario}.`);
            limpiarCuadroTexto();
        } else {
            // ¡PERDISTE! Se acabaron las vidas
            finalizarJuego(false);
        }
    }
}

// Función para manejar el final del juego (ganar o perder)
function finalizarJuego(gano) {
    juegoTerminado = true;
    botonIntentar.setAttribute('disabled', 'true'); // Deshabilitar "Intentar"
    botonReiniciar.removeAttribute('disabled'); // Habilitar "Nuevo juego"
    imagenIA.classList.remove('escondido'); // Mostrar imagen de la IA

    if (gano) {
        // Mensaje de victoria
        asignarTextoElemento(titulo, "¡Felicidades! 🎉");
        titulo.className = 'titulo-ganado'; // Aplicar sombra verde
        asignarTextoElemento(parrafo, `¡Adivinaste el número secreto (${numAleatorio}) en ${intentos} ${intentos === 1 ? 'intento' : 'intentos'}!`);
    } else {
        // Mensaje de derrota (Game Over)
        asignarTextoElemento(titulo, "¡GAME OVER! 😢");
        titulo.className = 'titulo-perdido'; // Aplicar sombra roja
        asignarTextoElemento(parrafo, `Lo siento, se acabaron tus ${maxIntentos} intentos. 
            El número secreto era ${numAleatorio}.`);
    }

    // El mensaje de "¿Quieres volver a jugar?" está implícito en el botón "Nuevo juego" que se habilita.
}

// Función para el botón "Nuevo juego"
function reiniciarJuego() {
    iniciarJuego(); 
}

// Arrancar el juego por primera vez
iniciarJuego();