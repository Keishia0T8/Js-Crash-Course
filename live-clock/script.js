// Task 7: Live Clock
// Display the current time as HH:MM:SS, updating every second, with
// single digits always zero-padded.

const clockEl = document.getElementById("clock");

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());
  clockEl.textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock, 1000);
