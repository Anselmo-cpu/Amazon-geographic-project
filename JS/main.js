// main.js — Interactividad básica para Amazon Geographic Project


// Smooth scroll for nav links
document.querySelectorAll('.nav-list a').forEach(a => {
a.addEventListener('click', (e) => {
e.preventDefault();
const target = document.querySelector(a.getAttribute('href'));
if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
});
});


// Modal for trailer
const modal = document.getElementById('modal');
const open = document.getElementById('open-trailer');
const close = document.getElementById('close-modal');
const body = document.getElementById('modal-body');


open.addEventListener('click', () => {
body.innerHTML = `<iframe width="100%" height="480" src="<iframe width="560" height="315" src="https://www.youtube.com/embed/c3AZmVI7ZDI?si=5Iayevucy3pTObX5" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>" title="Trailer The Burning Season" frameborder="0" allowfullscreen></iframe>`;
modal.classList.remove('hidden');
modal.setAttribute('aria-hidden', 'false');
});


close.addEventListener('click', () => {
modal.classList.add('hidden');
modal.setAttribute('aria-hidden', 'true');
body.innerHTML = '';
});


modal.addEventListener('click', (e) => {
if(e.target === modal){
close.click();
}
});


