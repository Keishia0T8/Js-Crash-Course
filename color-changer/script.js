// Task 5: Background Color Changer
// The same button evolves: the first several clicks cycle through a hardcoded
// palette, then subsequent clicks generate random RGB colors programmatically.

const PRESET_COLORS = [
  "tomato",
  "gold",
  "mediumseagreen",
  "dodgerblue",
  "#8e44ad", // purple
];

const changeBtn = document.getElementById("change-btn");
const clickCountEl = document.getElementById("click-count");
const currentColorEl = document.getElementById("current-color");

let clickCount = 0;

function randomRGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function nextColor() {
  // For the first PRESET_COLORS.length clicks, cycle through the hardcoded list.
  if (clickCount < PRESET_COLORS.length) {
    return PRESET_COLORS[clickCount];
  }
  // After that, generate colors programmatically.
  return randomRGB();
}

changeBtn.addEventListener("click", () => {
  const color = nextColor();
  document.body.style.backgroundColor = color;
  currentColorEl.textContent = `Color: ${color}`;

  clickCount++;
  clickCountEl.textContent = `Clicks: ${clickCount}`;
});
