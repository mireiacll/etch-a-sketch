const container = document.getElementById("container");
const button = document.getElementById("resizeBtn");

createGrid(16);

button.addEventListener("click", () => {

  let size = prompt("Enter number of squares per side (max 100)");

  if (size > 100) {
    alert("Maximum is 100!");
    return;
  }

  createGrid(size);
});

function createGrid(size) {
  const container = document.getElementById("container");

  container.innerHTML = ""; // removes old grid

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");

    square.style.width = squareSize + "px";
    square.style.height = squareSize + "px";

    square.dataset.opacity =0;

    square.addEventListener("mouseenter", () => {
      if (!square.style.backgroundColor) {
        square.style.backgroundColor = randomColor();
      }

      let opacity = Number(square.dataset.opacity);

      if (opacity < 1) {
        opacity += 0.1;
        square.dataset.opacity = opacity;
        square.style.opacity = opacity;
      }

    });

    container.appendChild(square);
  }
}

function randomColor() {

  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r}, ${g}, ${b})`;
}