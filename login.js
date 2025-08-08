document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".login-box");
  
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Stop form from reloading the page
  
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
  
      if (email === "c241185@ugrad.iiuc.ac.bd" && password === "12345") {
        window.location.href = "12.html"; // Redirect if correct
      } else {
        alert("❌ Invalid email or password!");
      }
    });
  });