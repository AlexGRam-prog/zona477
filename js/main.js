// ZONA 477 · Interacciones mínimas

// 1. Menú en celular
const boton = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', abierto);
  });
}

// 2. Marca la página actual en el menú
const pagina = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.menu a').forEach((a) => {
  if (a.getAttribute('href') === pagina) a.classList.add('activo');
});

// 3. Las secciones aparecen suavemente al hacer scroll
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observador.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));

// 4. Año automático en el pie de página
document.querySelectorAll('.anio').forEach((el) => (el.textContent = new Date().getFullYear()));
