// Task 6: Character & Word Counter
// Update character and word counts live as the user types in the textarea.

const textInput = document.getElementById("text-input");
const charCountEl = document.getElementById("char-count");
const wordCountEl = document.getElementById("word-count");

function countWords(text) {
  const trimmed = text.trim();
  if (trimmed === "") {
    return 0;
  }
  // Collapse any run of whitespace (spaces, tabs, newlines) into a single
  // separator so extra spaces between words don't inflate the count.
  return trimmed.split(/\s+/).length;
}

function updateCounts() {
  const text = textInput.value;
  charCountEl.textContent = text.length;
  wordCountEl.textContent = countWords(text);
}

textInput.addEventListener("input", updateCounts);

updateCounts();
