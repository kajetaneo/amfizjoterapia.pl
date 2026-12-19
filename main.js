// Entrances: stagger the parts of each section as it enters
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('section, footer').forEach((sec) => {
  sec.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i, 6) * 75}ms`;
    io.observe(el);
  });
});
document.querySelectorAll('.shutter').forEach((el) => io.observe(el));

// First visit accordion
const stages = [...document.querySelectorAll('.stage')];
stages.forEach((st) => {
  st.querySelector('.stage__name').addEventListener('click', () => {
    stages.forEach((s) => {
      const open = s === st;
      s.classList.toggle('is-open', open);
      s.querySelector('.stage__name').setAttribute('aria-expanded', open);
    });
  });
});

// Location tabs
const tabs = [...document.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => select(t));
  t.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    select(next); next.focus();
  });
});

// Booking menu: hover opens it on desktop, a tap or click toggles it anywhere
const books = [...document.querySelectorAll('.book')];
function setBook(b, open) {
  b.classList.toggle('is-open', open);
  b.querySelector('button').setAttribute('aria-expanded', open);
}
books.forEach((b) => {
  b.querySelector('button').addEventListener('click', () => {
    const open = !b.classList.contains('is-open');
    books.forEach((o) => setBook(o, false));
    setBook(b, open);
  });
  b.addEventListener('focusout', (e) => { if (!b.contains(e.relatedTarget)) setBook(b, false); });
});
document.addEventListener('click', (e) => { books.forEach((b) => { if (!b.contains(e.target)) setBook(b, false); }); });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  books.forEach((b) => { if (b.classList.contains('is-open')) { setBook(b, false); b.querySelector('button').focus(); } });
});

// Safety net: never leave content hidden if the observer does not fire
// (background tabs, embedded frames, old browsers).
function showAll() {
  document.querySelectorAll('.reveal, .shutter').forEach((el) => el.classList.add('is-in'));
}
if (!('IntersectionObserver' in window)) showAll();
setTimeout(showAll, 1200);
// The first screen never waits for the observer.
requestAnimationFrame(() => document.querySelectorAll('.hero .reveal').forEach((el) => el.classList.add('is-in')));
