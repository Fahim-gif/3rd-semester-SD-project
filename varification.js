document.getElementById('verification-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const code = document.getElementById('code').value;
  
    // Simulate verification process (you can replace this with actual logic)
    console.log('Verification code entered:', code);
  
    // Optional feedback
    alert('Verification code submitted. If valid, you will be redirected.');
  });
  