window.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("status");
  
    if (status === "success") {
      const messageElement = document.getElementById("status-message");
      messageElement.textContent = "✔ Registration confirmed!";
  
      // Remove message after 3 seconds
        setTimeout(() => {
          messageElement.textContent = "";
          
          // Optionally remove query param from URL
          const newUrl = window.location.origin + window.location.pathname;
          window.history.replaceState({}, document.title, newUrl);
        }, 3000);
      }
    });