document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signupForm");
  const nameField = document.getElementById("name");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirmPassword");
  const phone = document.getElementById("phone");
  const terms = document.getElementById("terms");
  const msg = document.getElementById("password_match_message");

  // Password live check
  form.addEventListener("input", () => {
    if (confirm.value.length === 0) {
      msg.textContent = "";
    } else if (password.value !== confirm.value) {
      msg.textContent = "Passwords do not match.";
      msg.style.color = "red";
    } else {
      msg.textContent = "Passwords match.";
      msg.style.color = "green";
    }
  });

  // Full validation on submit
  form.addEventListener("submit", (e) => {
    let errors = [];

    if (nameField.value.trim() === "") {
      errors.push("Full Name is required.");
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email.value)) {
      errors.push("Please enter a valid email address.");
    }

    if (password.value.length < 6) {
      errors.push("Password must be at least 6 characters.");
    }

    if (password.value !== confirm.value) {
      errors.push("Passwords must match.");
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone.value)) {
      errors.push("Phone number must be 10 digits.");
    }

    if (!terms.checked) {
      errors.push("You must agree to Terms & Conditions.");
    }

    if (errors.length > 0) {
      e.preventDefault();
      alert(errors.join("\n"));
    }
  });
});
