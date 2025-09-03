function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const error = document.getElementById("error-message");

  if (!name || !email || !password) {
    error.textContent = "All fields are required.";
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    error.textContent = "Please enter a valid email.";
    return false;
  }

  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }

  error.textContent = "";
  alert("Form submitted successfully!");
  return true;
}