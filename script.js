


const canvas = document.getElementById("game"); /*trae el id del game */
const ctx = canvas.getContext("2d"); /*es el pincel con el que dibujaremos canvas que es en 2d*/

const box = 20;  /*Es el tamaño de la caja como en celda  */
const canvasSize = 400;  /*el tamaño todal de canvas  */
const totalBoxes = canvasSize / box;  /*la cantidad de celdas*/

//Crear la serpiente
let snake = [{ x: 9 * box, y: 9 * box }]; /*es la posicion donde inicia la serpiente*/
//Crear Food se usan los dos corchotes por que es un array y objeto
let food = { //somo es un array se usa este corchete
  x: Math.floor(Math.random() * totalBoxes) * box,
  y: Math.floor(Math.random() * totalBoxes) * box, /*la comida aparece aleatoriamente*/
};

let direction = "RIGHT";

document.addEventListener("keydown", (e) => {  /* Es una funcion que se usa cuando se presiona una tecla*/
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  else if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});   /*la serpiente no puede en direccion contraria */

function draw() {
  ctx.clearRect(0, 0, canvasSize, canvasSize); /* limpia el canvas en cada cuadro para dibujar desde cero*/

  // Snake
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green"; //operario de condicion si es la cabeza es lime si no es green
    ctx.fillRect(snake[i].x, snake[i].y, box, box); //se dibuja un cuadro en el canvas del segmenmmto actual
  }  /*recorre cada parte del cuerpo de la snake y lo di
  
  buja la cabeza lime y el cuerpo gree */

  // Food
  ctx.fillStyle = "red";  /*Es el lapiz con el que dibujas ya esta definida la funcion  */
  ctx.fillRect(food.x, food.y, box, box); /*dibujar la comida, dibuja un rectangulo solido*/
  //fillstyle ** ahora seria rojo
  // Head position
  let headX = snake[0].x;  //es un arreglo y dice las coordenadas donde esta la cabeza
  let headY = snake[0].y;   //para despues mover la cabeza segun la direccion

  if (direction === "UP") headY -= box; /* sube una casilla */
  else if (direction === "DOWN") headY += box; /*baja */
  else if (direction === "LEFT") headX -= box; /*resta en x */
  else if (direction === "RIGHT") headX += box; /*suma */
  /* calcula donde ira la cabeza de la snake*/

  // Game over (walls or self)
  if (
    headX < 0 || headY < 0 || //si la serpiente salio por izquierda o debajo
    headX >= canvasSize || headY >= canvasSize || //derecha o arriba
    snake.some((segment, index) => index !== 0 && segment.x === headX && segment.y === headY)//snake es un array de segmentos {x, y}; el primer elemento snake[0] es la cabeza.
  ) {  //some(...) recorre los segmentos y devuelve true si algún segmento (distinto de la cabeza) tiene las mismas coordenadas que la nueva headX, headY.
    alert("¡Juego terminado!");
    document.location.reload();
  } /* Si la cabeza se sale del área o se choca con su propio cuerpo: pierde. */

  // Eat food
  if (headX === food.x && headY === food.y) { //aqui se determina si come crece
    food = {
      x: Math.floor(Math.random() * totalBoxes) * box,
      y: Math.floor(Math.random() * totalBoxes) * box,
    };
  } else {
    snake.pop(); //pop() sirve para recortar la cola cuando no hay comida, manteniendo la longitud de la serpiente constante.
  }
  
  snake.unshift({ x: headX, y: headY });
  /* Si la cabeza llega donde está la comida: no se elimina la cola → crece. */
  }  /* Si no come: se mueve normalmente → se elimina el último segmento */

 /*Se añade una nueva cabeza con la nueva posición. */


setInterval(draw, 150); /*actualiza la pantalla cada 0.15 segundos */



