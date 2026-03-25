// ── Waitlist form ──────────────────────────────────────────
const form = document.getElementById('waitlistForm');
const success = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const company = form.company.value.trim();

  if (!name || !email || !company) {
    const first = [form.name, form.email, form.company].find(
      (f) => !f.value.trim()
    );
    first && first.focus();
    return;
  }

  // In production, replace this with a real API call, e.g.:
  // await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({name, email, company}) })

  const entry = { name, email, company, challenge: form.challenge.value.trim(), ts: new Date().toISOString() };
  const existing = JSON.parse(localStorage.getItem('stratum_waitlist') || '[]');
  existing.push(entry);
  localStorage.setItem('stratum_waitlist', JSON.stringify(existing));

  form.style.display = 'none';
  success.classList.add('visible');
});

// ── Smooth scroll nav ─────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Mobile menu toggle ────────────────────────────────────
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.display = open ? '' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '64px';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = '#fff';
  navLinks.style.padding = '16px 24px 24px';
  navLinks.style.borderBottom = '1px solid #e5e7eb';
  navLinks.style.gap = '20px';
  if (open) navLinks.removeAttribute('style');
});

// ── Scroll-in animation ───────────────────────────────────
const observer = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in-view')),
  { threshold: 0.1 }
);

document.querySelectorAll('.card, .pillar, .step, .stat').forEach((el) => {
  el.classList.add('fade-up');
  observer.observe(el);
});

// Inject animation styles
const style = document.createElement('style');
style.textContent = `
  .fade-up { opacity: 0; transform: translateY(20px); transition: opacity 0.5s ease, transform 0.5s ease; }
  .fade-up.in-view { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
