// Task 3: Palindrome Checker
// Accepts a string, lowercases it, strips non-letter characters, and checks
// whether it reads the same backward and forward.

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

// --- Demo output ---
const testWords = [
  "racecar",
  "hello",
  "A man, a plan, a canal: Panama",
  "Was it a car or a cat I saw?",
  "JavaScript",
  "Madam",
  "",
];

testWords.forEach((word) => {
  console.log(`isPalindrome(${JSON.stringify(word)}) -> ${isPalindrome(word)}`);
});

module.exports = { isPalindrome };
