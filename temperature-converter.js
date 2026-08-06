// Task 1: Temperature Converter
// Convert between Celsius and Fahrenheit using standard math formulas.

function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function fahrenheitToCelsius(f) {
  return ((f - 32) * 5) / 9;
}

// --- Demo output ---
const celsiusValues = [0, 25, 37, 100, -40];
const fahrenheitValues = [32, 77, 98.6, 212, -40];

celsiusValues.forEach((c) => {
  const f = celsiusToFahrenheit(c);
  console.log(`${c}°C is ${f}°F`);
});

fahrenheitValues.forEach((f) => {
  const c = fahrenheitToCelsius(f);
  console.log(`${f}°F is ${c.toFixed(2)}°C`);
});

module.exports = { celsiusToFahrenheit, fahrenheitToCelsius };
