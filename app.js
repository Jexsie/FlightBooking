// Main application logic

// Initialize app when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Check if we're on an auth page
  const isAuthPage =
    window.location.pathname.includes("index.html") ||
    window.location.pathname.includes("signup.html");

  // If not authenticated and not on auth page, redirect to login
  if (!isAuthPage && !auth.isAuthenticated()) {
    window.location.href = "index.html";
  }

  // If authenticated and on auth page, redirect to dashboard
  if (isAuthPage && auth.isAuthenticated()) {
    window.location.href = "dashboard.html";
  }
});

// Handle login form
if (document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorDiv = document.getElementById("errorMessage");
    errorDiv.textContent = "";

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
      auth.login(email, password);
      window.location.href = "dashboard.html";
    } catch (error) {
      errorDiv.textContent = error.message;
    }
  });
}

// Handle signup form
if (document.getElementById("signupForm")) {
  document.getElementById("signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorDiv = document.getElementById("errorMessage");
    const successDiv = document.getElementById("successMessage");
    errorDiv.textContent = "";
    successDiv.textContent = "";

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validate password match
    if (password !== confirmPassword) {
      errorDiv.textContent = "Passwords do not match";
      return;
    }

    try {
      auth.register(name, email, password);
      successDiv.textContent = "Account created successfully! Redirecting...";
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1500);
    } catch (error) {
      errorDiv.textContent = error.message;
    }
  });
}
