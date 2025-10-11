// Mobile menu toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar   = document.querySelector('.navbar');
const header   = document.querySelector('.header');

menuIcon?.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});

// Smooth scroll to sections + close menu on click
const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const hash = link.getAttribute('href');
    const target = document.querySelector(hash);
    if (target) {
      e.preventDefault();
      const offset = (header?.offsetHeight ?? 0) + 12; // fixed header offset
      const y = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    navbar?.classList.remove('active');
    menuIcon?.classList.remove('bx-x');
  });
});

// Scroll spy (highlights current section link) + header style on scroll
const sections = document.querySelectorAll('section[id]');
const setActiveLink = () => {
  const offset = (header?.offsetHeight ?? 0) + 12;
  const pos = window.scrollY + offset;

  sections.forEach(sec => {
    if (pos >= sec.offsetTop && pos < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(a => a.classList.remove('active'));
      document
        .querySelector(`.navbar a[href="#${sec.id}"]`)
        ?.classList.add('active');
    }
  });

  if (window.scrollY > 10) header?.classList.add('scrolled');
  else header?.classList.remove('scrolled');
};

// rAF throttle for performance
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { setActiveLink(); ticking = false; });
    ticking = true;
  }
});
setActiveLink();
