// Task 10 (API version): Quote Generator
// Instead of a hardcoded array, fetch a random quote live from
// https://dummyjson.com/quotes/random, with loading and error states.

const QUOTE_API_URL = "https://dummyjson.com/quotes/random";

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");

function setLoadingState() {
  quoteTextEl.classList.remove("error");
  quoteTextEl.textContent = "Loading quote...";
  quoteAuthorEl.textContent = "";
  newQuoteBtn.disabled = true;
}

function setErrorState(message) {
  quoteTextEl.classList.add("error");
  quoteTextEl.textContent = message || "Something went wrong loading the quote. Please try again.";
  quoteAuthorEl.textContent = "";
  newQuoteBtn.disabled = false;
}

function setQuote(quote, author) {
  quoteTextEl.classList.remove("error");
  quoteTextEl.textContent = quote;
  quoteAuthorEl.textContent = author;
  newQuoteBtn.disabled = false;
}

async function fetchRandomQuote() {
  setLoadingState();

  try {
    const response = await fetch(QUOTE_API_URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    // dummyjson returns { id, quote, author }
    const text = data.quote || data.text;
    const author = data.author;

    if (!text) {
      throw new Error("Unexpected response shape from quote API.");
    }

    setQuote(text, author);
  } catch (err) {
    setErrorState("Couldn't load a quote right now. Check your connection and try again.");
    console.error("Failed to fetch quote:", err);
  }
}

newQuoteBtn.addEventListener("click", fetchRandomQuote);

fetchRandomQuote();
