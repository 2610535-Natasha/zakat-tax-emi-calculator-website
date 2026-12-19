// Demo-only login. Production websites must authenticate users on a secure server.
(function () {
  const form = document.getElementById("loginForm");
  if (!form) return;
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");
  const message = document.getElementById("loginMessage");
  const KEY = "zakatTaxEmiDemoUsers";

  const params = new URLSearchParams(window.location.search);
  if (params.get("registered") === "1") {
    message.textContent = "Your account has been created successfully. Please log in.";
    message.classList.add("success");
  }

  document.getElementById("toggleLoginPassword").addEventListener("click", function () {
    const reveal = passwordInput.type === "password";
    passwordInput.type = reveal ? "text" : "password";
    this.textContent = reveal ? "Hide" : "Show";
  });

  async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Please open this website using localhost or a secure browser connection to log in.");
    }
    const bytes = new TextEncoder().encode(password);
    const digest = await window.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    message.textContent = "";
    message.className = "signup-message";
    document.getElementById("loginEmailError").textContent = "";
    document.getElementById("loginPasswordError").textContent = "";

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    let valid = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("loginEmailError").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (!password) {
      document.getElementById("loginPasswordError").textContent = "Please enter your password.";
      valid = false;
    }
    if (!valid) return;

    try {
      const users = JSON.parse(localStorage.getItem(KEY) || "{}");
      const user = users[email];
      const enteredHash = await hashPassword(password);
      if (!user || user.passwordHash !== enteredHash) {
        message.textContent = "Email or password is incorrect. Please try again or create an account.";
        message.classList.add("error");
        return;
      }
      sessionStorage.setItem("zakatTaxEmiLoggedIn", email);
      message.textContent = "Login successful! Taking you to the home page...";
      message.classList.add("success");
      window.setTimeout(() => { window.location.href = "index.html"; }, 1200);
    } catch (error) {
      message.textContent = error.message || "Unable to log in. Please try again.";
      message.classList.add("error");
    }
  });
})();
