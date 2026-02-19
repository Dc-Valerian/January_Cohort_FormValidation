const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  const usernameValue = username.value.trim();
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  const isValid = true;

  // CLEAR MESSAGE
  message.textContent = "";

  // USERNAME VALIDATION
  if (usernameValue === "") {
    username.classList.add("error");
    username.classList.remove("success");
    isValid = false;
  } else {
    username.classList.remove("error");
    username.classList.add("success");
  }

  // EMAIL VALIDATION
  if (emailValue === "") {
    email.classList.add("error");
    email.classList.remove("success");
    isValid = false;
  } else {
    email.classList.remove("error");
    email.classList.add("success");
  }

  // PASSWORD VALIDATION
  if (passwordValue.length < 6) {
    password.classList.add("error");
    password.classList.remove("success");
    message.textContent = "Password must be at least 6 characters long.";
    message.style.color = "red";
    isValid = false;
  } else {
    password.classList.remove("error");
    password.classList.add("success");
  }

  if (isValid) {
    message.textContent = "Registration successful!";
    message.style.color = "green";
  }
});
