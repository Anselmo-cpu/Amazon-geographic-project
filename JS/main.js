// main.js — Interactividad básica para Amazon Geographic Project


// Smooth scroll for nav links
document.querySelectorAll('.nav-list a').forEach(a => {
a.addEventListener('click', (e) => {
e.preventDefault();
const target = document.querySelector(a.getAttribute('href'));
if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
});
});



