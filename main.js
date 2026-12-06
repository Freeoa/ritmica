// Landing Rítmica — interacciones
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Revelado al hacer scroll + barras de la semana + contadores
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    if (e.target.matches('.stat')) countUp($('.stat__n', e.target));
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
$$('.reveal, .week').forEach((el) => io.observe(el));

function countUp(el) {
  if (!el) return;
  const to = +el.dataset.count, t0 = performance.now(), d = 1100;
  if (reduce) { el.textContent = to; return; }
  const tick = (t) => {
    const p = Math.min((t - t0) / d, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Parallax suave del hero con el ratón (solo con puntero fino)
const hero = $('.hero');
if (hero && !reduce && matchMedia('(pointer:fine)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    $$('.parallax', hero).forEach((el) => {
      const d = +el.dataset.depth || 8;
      if (el.tagName === 'IMG') el.style.transform = `translate(${-x * d}px, ${-y * d}px) scale(1.02)`;
      else el.style.translate = `${-x * d * 1.4}px ${-y * d * 1.4}px`;
    });
  });
}

// Pasos "Un día en Rítmica"
const labels = ['DINOS CÓMO LLEGAS', 'ENTRENA CON GUÍA', 'MIRA CÓMO AVANZAS'];
const texts = [
  'Antes de entrenar cuentas en 10 segundos cómo has dormido y si algo te duele. La sesión se ajusta a ti.',
  'Pantalla grande, temporizador y descanso con cuenta atrás, para usarla con el móvil en el suelo.',
  'Pruebas de flexibilidad y fuerza, carga semanal y gráficos para ver cómo cambia todo con las semanas.',
];
$$('.steps button').forEach((b) =>
  b.addEventListener('click', () => {
    $$('.steps button').forEach((x) => x.classList.toggle('is-on', x === b));
    $('#stepLabel').textContent = labels[+b.dataset.step];
    $('#stepText').textContent = texts[+b.dataset.step];
  })
);

// Botón fijo en móvil: aparece tras el hero, se oculta en el precio
const sticky = $('.sticky-cta');
const price = $('#precio');
const heroEl = $('.hero');
const check = () => {
  const past = heroEl.getBoundingClientRect().bottom < 0;
  const pr = price.getBoundingClientRect();
  const inPrice = pr.top < innerHeight * 0.7 && pr.bottom > 0;
  sticky.classList.toggle('is-on', past && !inPrice);
};
addEventListener('scroll', check, { passive: true });
check();

// Acordeón: una abierta a la vez
$$('.faq details').forEach((d) =>
  d.addEventListener('toggle', () => {
    if (d.open) $$('.faq details').forEach((o) => o !== d && (o.open = false));
  })
);

// Botón de tema: alterna el fondo de marco (claro/oscuro) de la página
// Si Supabase devuelve aquí al usuario (confirmación de correo o recuperar contraseña), lo llevamos a la app con sus parámetros.
if (/[?&]code=|[?&]error|type=recovery|access_token=/.test(location.search + location.hash)) {
  location.replace('app/' + location.search + location.hash);
}
