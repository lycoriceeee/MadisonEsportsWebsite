const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Header turns solid once you leave the top
const header = document.querySelector('[data-header]');
const solid = () => header?.toggleAttribute('data-scrolled', window.scrollY > 40);
window.addEventListener('scroll', solid, { passive: true });
solid();

if (!still) {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); seen.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('will-reveal');
    seen.observe(el);
  });
}
