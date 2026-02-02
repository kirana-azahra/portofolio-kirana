// Menampilkan tahun otomatis di footer
const yearSpan = document.getElementById('year');
yearSpan.textContent = new Date().getFullYear();


// Toggle navigasi untuk mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));