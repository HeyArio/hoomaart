(() => {
  const h = document.documentElement;
  const btn = document.getElementById('lang');
  btn.addEventListener('click', () => {
    const fa = h.lang !== 'fa';
    h.lang = fa ? 'fa' : 'en';
    h.dir = fa ? 'rtl' : 'ltr';
    try { localStorage.setItem('hooma-lang', h.lang); } catch (e) {}
  });
  const els = document.querySelectorAll('.rv');
  const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
})();
