// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to 'dark'
const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

themeToggle?.addEventListener('click', () => {
  const theme = htmlElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  htmlElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinksList = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinksList.classList.toggle('active');
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinksList.classList.remove('active');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav') && navLinksList.classList.contains('active')) {
    hamburger.classList.remove('active');
    navLinksList.classList.remove('active');
  });
});

// Scroll reveal
const reveals = document.querySelectorAll('.section');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-card, .timeline-item, .project-card, .contact-link').forEach((el, i) => {
        el.style.animationDelay = `${i * 0.08}s`;
        el.classList.add('visible');
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .timeline-item, .project-card, .contact-link').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el.closest('.section') || el);
});

// Simple reveal observer for any .reveal elements
const simpleObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => simpleObserver.observe(el));

// Nav active state
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));
