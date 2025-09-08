document.getElementById('year').textContent = new Date().getFullYear();

const navBtn = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');
navBtn.addEventListener('click', () => {
    navList.classList.toggle('open');
});

const form = document.querySelector('#contact form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = form.name.value.trim();
    const email = form.email.value.trim();
    if (!nome || !email) {
        alert('Compila i campi obbligatori');
        return;
    }
    alert('Messaggio inviato');
    form.reset();
});