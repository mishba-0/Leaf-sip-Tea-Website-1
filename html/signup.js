// Get elements
const recoverForm = document.getElementById("recover");
const loginForm = document.getElementById("signup");

// Show recover form
function showRecover() {
  recoverForm.style.display = "block";
  loginForm.style.display = "none";
}

// Show login form
function showLogin() {
  loginForm.style.display = "block";
  recoverForm.style.display = "none";
}

// Check hash in URL for toggle
function checkHash() {
  if (window.location.hash === "#recover") {
    showRecover();
  } else {
    showLogin();
  }
}

// Link listeners
window.addEventListener("hashchange", checkHash);
window.addEventListener("load", checkHash);

// Buttons handling
document.querySelector('a[href="#login"]')?.addEventListener("click", () => {
  window.location.hash = "#login";
});

document.querySelector('a[href="#recover"]')?.addEventListener("click", () => {
  window.location.hash = "#recover";
});

// Submit button alert
document.querySelectorAll(".btn-style1")[0]?.addEventListener("click", () => {
  alert("Password reset link sent to your email!");
});
