// Task 9: Registration Form Validation
// On submit, prevent the page refresh and validate Name, Email, and Password,
// showing a red error message beneath any invalid field.

const form = document.getElementById("registration-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

const successMessage = document.getElementById("success-message");

function setError(input, errorEl, message) {
  errorEl.textContent = message;
  if (message) {
    input.classList.add("invalid");
  } else {
    input.classList.remove("invalid");
  }
}

function isValidEmail(email) {
  // Must contain an "@" and a "." after it, with something on either side.
  const atIndex = email.indexOf("@");
  if (atIndex <= 0) return false;
  const domainPart = email.slice(atIndex + 1);
  const dotIndex = domainPart.indexOf(".");
  return dotIndex > 0 && dotIndex < domainPart.length - 1;
}

function validateForm() {
  let isValid = true;
  successMessage.style.display = "none";

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name === "") {
    setError(nameInput, nameError, "Name is required.");
    isValid = false;
  } else {
    setError(nameInput, nameError, "");
  }

  if (email === "") {
    setError(emailInput, emailError, "Email is required.");
    isValid = false;
  } else if (!isValidEmail(email)) {
    setError(emailInput, emailError, "Enter a valid email address (must include @ and a domain).");
    isValid = false;
  } else {
    setError(emailInput, emailError, "");
  }

  if (password === "") {
    setError(passwordInput, passwordError, "Password is required.");
    isValid = false;
  } else if (password.length < 8) {
    setError(passwordInput, passwordError, "Password must be at least 8 characters long.");
    isValid = false;
  } else {
    setError(passwordInput, passwordError, "");
  }

  return isValid;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (validateForm()) {
    successMessage.style.display = "block";
    form.reset();
  }
});
