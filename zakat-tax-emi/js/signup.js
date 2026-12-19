// Demo-only registration. For a real website, use a secure backend authentication service.
(function () {
  const form = document.getElementById("signupForm");
  if (!form) return;

  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword")
  };
  const errorIds = {
    fullName: "nameError",
    email: "emailError",
    password: "passwordError",
    confirmPassword: "confirmError"
  };
  const message = document.getElementById("signupMessage");
  const STORAGE_KEY = "zakatTaxEmiDemoUsers";

  document.querySelectorAll(".show-password").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.target);
      const reveal = input.type === "password";
      input.type = reveal ? "text" : "password";
      button.textContent = reveal ? "Hide" : "Show";
    });
  });

  Object.keys(fields).forEach(key => fields[key].addEventListener("input", () => {
    fields[key].classList.remove("invalid");
    document.getElementById(errorIds[key]).textContent = "";
    message.textContent = "";
    message.className = "signup-message";
  }));

  async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Please open this website using localhost or a secure browser connection to use the demo account.");
    }
    const bytes = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    let valid = true;

    Object.keys(fields).forEach(key => {
      fields[key].classList.remove("invalid");
      document.getElementById(errorIds[key]).textContent = "";
    });
    document.getElementById("termsError").textContent = "";
    message.textContent = "";
    message.className = "signup-message";

    function showError(key, text) {
      fields[key].classList.add("invalid");
      document.getElementById(errorIds[key]).textContent = text;
      valid = false;
    }

    const name = fields.fullName.value.trim();
    const email = fields.email.value.trim().toLowerCase();

    if (name.length < 3) showError("fullName", "Please enter your full name (at least 3 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) showError("email", "Please enter a valid email address.");
    if (fields.password.value.length < 8) showError("password", "Password must be at least 8 characters.");
    if (!fields.confirmPassword.value || fields.confirmPassword.value !== fields.password.value) {
      showError("confirmPassword", "Both passwords must match.");
    }
    if (!document.getElementById("terms").checked) {
      document.getElementById("termsError").textContent = "Please agree before creating your account.";
      valid = false;
    }

    if (!valid) {
      message.textContent = "Please correct the highlighted fields.";
      message.classList.add("error");
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Creating account...";

    try {
      const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (users[email]) {
        showError("email", "An account with this email already exists. Please log in.");
        message.textContent = "This email is already registered.";
        message.classList.add("error");
        return;
      }

      users[email] = {
        name: name,
        passwordHash: await hashPassword(fields.password.value)
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

      message.textContent = "Account created successfully! Redirecting you to the login page...";
      message.classList.add("success");
      form.reset();
      window.setTimeout(() => {
        window.location.href = "login.html?registered=1";
      }, 1800);
    } catch (error) {
      message.textContent = error.message || "Could not create account. Please try again.";
      message.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Create Account <span aria-hidden="true">→</span>';
    }
  });

  document.getElementById("termsLink").addEventListener("click", event => {
    event.preventDefault();
    alert("Demo terms: This website provides calculator estimates only. Demo account details stay in this browser. Do not use a real or reused password.");
  });
})();
