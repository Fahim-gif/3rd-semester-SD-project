// Placeholder JavaScript functionality
// Add interactivity here if needed, e.g., tab switching, search filters

document.addEventListener("DOMContentLoaded", () => {
    console.log("Research page loaded successfully.");
  
    // Example: Smooth scroll to section
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });