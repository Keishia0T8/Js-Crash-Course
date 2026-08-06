// Task 4: Number Counter
// Increment / decrement / reset a number display, coloring it green (positive),
// red (negative), or black (zero).

let count = 0;

const display = document.getElementById("display");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");
const resetBtn = document.getElementById("reset-btn");

function updateDisplay() {
  display.textContent = count;

  display.classList.remove("positive", "negative", "zero");

  if (count > 0) {
    display.classList.add("positive");
  } else if (count < 0) {
    display.classList.add("negative");
  } else {
    display.classList.add("zero");
  }
}

incrementBtn.addEventListener("click", () => {
  count++;
  updateDisplay();
});

decrementBtn.addEventListener("click", () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

updateDisplay();
