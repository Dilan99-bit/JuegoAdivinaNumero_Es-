# Juego de Adivinar el Número

Pequeño juego web en JavaScript donde el jugador debe adivinar un número secreto entre 1 y 10 en un máximo de 3 intentos.

## Archivos principales

- `index.html`: estructura de la página y los botones para jugar.
- `style.css`: estilos visuales del juego.
- `App.js`: lógica del juego y comportamiento interactivo.
- `img/`: imágenes utilizadas por la interfaz.

## Cómo jugar

1. Abrir `index.html` en el navegador.
2. Ingresar un número entre 1 y 10 en el campo de entrada.
3. Presionar el botón `Intentar`.
4. El juego indicará si el número secreto es mayor o menor.
5. Tienes 3 intentos para adivinar correctamente.
6. Si ganas o pierdes, puedes presionar `Nuevo juego` para volver a jugar.

## Comportamiento

- El número secreto se genera aleatoriamente entre 1 y 10.
- El juego muestra el conteo de intentos actuales.
- Si el número es correcto, se muestra un mensaje de victoria.
- Al agotar los 3 intentos, el juego termina y muestra el número secreto.

## Requisitos

- Navegador web moderno.
- No se necesita servidor; basta con abrir `index.html`.

## Notas

- El botón `Nuevo juego` está deshabilitado hasta que termina la partida.
- El campo de entrada solo acepta números entre 1 y 10.
