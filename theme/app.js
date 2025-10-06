// Optional runtime hooks for small UX touches
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('header.site');
  let last = window.scrollY;
  addEventListener('scroll', () => {
    const y = window.scrollY;
    header.style.borderBottomColor = y > 10 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.06)';
    last = y;
  });
});

