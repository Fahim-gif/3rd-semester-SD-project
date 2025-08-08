function increaseLike(button) {
    const span = button.querySelector('.like-count');
    let count = parseInt(span.textContent);
    span.textContent = count + 1;
}




const openBtn = document.getElementById('openPost');
const modal = document.getElementById('postModal');
const closeBtn = document.getElementById('closePost');
const home = document.getElementById('home');

openBtn.onclick = () => {
  modal.style.display = 'flex';
  home.classList.add('blur');
};

closeBtn.onclick = () => {
  modal.style.display = 'none';
  home.classList.remove('blur');
};

// Optional: Close on outside click
window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    home.classList.remove('blur');
  }
};
