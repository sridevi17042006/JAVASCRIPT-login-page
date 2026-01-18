
  let isSignup = false;

  function toggleForm() {
    isSignup = !isSignup;
    document.getElementById("title").textContent = isSignup ? "Signup" : "Login";
    document.getElementById("confirmPassword").style.display = isSignup ? "block" : "none";
    document.querySelector(".switch").textContent =
      isSignup ? "Already have an account? Login" : "Don't have an account? Signup";
    document.getElementById("error").textContent = "";
  }

  function togglePassword() {
    const password = document.getElementById("password");
    const toggle = document.querySelector(".toggle");
    if (password.type === "password") {
      password.type = "text";
      toggle.textContent = "Hide";
    } else {
      password.type = "password";
      toggle.textContent = "Show";
    }
  }

  document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const error = document.getElementById("error");

    if (password.length < 6) {
      error.textContent = "Password must be at least 6 characters";
      return;
    }

    if (isSignup && password !== confirmPassword) {
      error.textContent = "Passwords do not match";
      return;
    }

    error.textContent = "";
    alert(isSignup ? "Signup successful!" : "Login successful!");
  });

