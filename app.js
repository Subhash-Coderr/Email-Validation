
const form = document.getElementById("emailForm");
const emailInput = document.getElementById("email");
const errorSpan = document.getElementById("error");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const emailValue = emailInput.value.trim();

  // Email regex code pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === "") {
    errorSpan.textContent = "Email is required";
    errorSpan.style.color = "red";
  } else if (!emailPattern.test(emailValue)) {
    errorSpan.textContent = "Please enter a valid email address";
    errorSpan.style.color = "red";
  } else {
    errorSpan.textContent = "Email is correct!";
    errorSpan.style.color = "green";

    form.submit();
  }
});
