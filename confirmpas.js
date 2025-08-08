document.getElementById("reset-password-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const newPassword = document.getElementById("new-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (newPassword === confirmPassword) {
    alert("✅ Password reset successful!");
    window.location.href = "login.html"; // Redirect to login
  } else {
    alert("❌ Passwords do not match. Please try again.");
  }
});

  
