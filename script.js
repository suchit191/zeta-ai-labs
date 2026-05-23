const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
const themeToggle = document.getElementById('themeToggle');

menuBtn.addEventListener('click', () => menu.classList.toggle('show'));
document.querySelectorAll('#menu a').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('show'));
});

const savedTheme = localStorage.getItem('zeta-theme');
if (savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('zeta-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const animateCounter = element => {
  const target = Number(element.dataset.count);
  const duration = 1600;
  const start = performance.now();
  const step = now => {
    const progress = Math.min((now - start) / duration, 1);
    const value = Math.floor(progress * target);
    element.textContent = value;
    if (progress < 1) requestAnimationFrame(step);
    else element.textContent = target;
  };
  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(counter => counterObserver.observe(counter));

window.addEventListener('mousemove', e => {
  const glow = document.querySelector('.cursor-glow');
  if (!glow) return;
  glow.style.left = `${e.clientX - 210}px`;
  glow.style.top = `${e.clientY - 210}px`;
});
