document.getElementById('forgot-password-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
  
    // TODO: Send this email to the backend
    console.log('Submitted email:', email);
  
    // Optional feedback
    alert('If this email is registered, a reset link will be sent.');
  });
  
