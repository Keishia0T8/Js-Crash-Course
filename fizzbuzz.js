// Task 2: FizzBuzz
// Print numbers 1 through 50. Multiples of 3 -> "Fizz", multiples of 5 -> "Buzz",
// multiples of both -> "FizzBuzz", otherwise the number itself.

for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
