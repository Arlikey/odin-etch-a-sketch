const body = document.querySelector("body");
const gridSizeBtn = document.querySelector("#grid-size-btn");

gridSizeBtn.addEventListener("click", () => {
  const gridSize = prompt("Enter grid size:");
  paintGrid(gridSize);
});

paintGrid(16);

function paintGrid(size) {
  const grid = document.querySelector(".grid");

  if (grid) body.removeChild(grid);
  const newGrid = document.createElement("div");
  newGrid.classList.add("grid");

  body.appendChild(newGrid);

  newGrid.addEventListener("mouseover", (event) => {
    const gridCell = event.target.closest(".grid__cell");

    if (!gridCell) {
      return;
    }

    const lightness = Math.random() * 100;
    const chroma = Math.random() * 100;
    const hue = Math.random() * 360;

    gridCell.style.backgroundColor = `oklch(${lightness}% ${chroma}% ${hue})`;
  });

  for (let i = 0; i < size; i++) {
    const gridRow = document.createElement("div");
    gridRow.classList.add("grid__row");

    newGrid.appendChild(gridRow);
    for (let j = 0; j < size; j++) {
      const gridCell = document.createElement("div");
      gridCell.classList.add("grid__cell");

      gridRow.appendChild(gridCell);
    }
  }
}
