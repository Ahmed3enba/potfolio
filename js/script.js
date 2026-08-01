// Theme toggle
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

function applyTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeIcon.textContent = '☀️';
  } else {
    themeIcon.textContent = '🌙';
  }
}

function toggleTheme() {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  themeIcon.textContent = isLight ? '☀️' : '🌙';
}

applyTheme();
themeToggle.addEventListener('click', toggleTheme);

// Typing animation
const typingText = document.getElementById('typingText');
const phrases = [
  'Front-End Developer',
  'UI/UX Enthusiast',
  'Responsive Web Builder',
  'React & JavaScript Specialist'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (!deleting) {
    charIndex += 1;
    typingText.textContent = currentPhrase.slice(0, charIndex);

    if (charIndex === currentPhrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1100);
      return;
    }
  } else {
    charIndex -= 1;
    typingText.textContent = currentPhrase.slice(0, charIndex);

    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 80);
}

typeEffect();

// Reveal on scroll
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

// Navigation active state and scroll progress
const navLinks = document.querySelectorAll('.site-nav a');
const sections = document.querySelectorAll('main section[id]');
const scrollProgress = document.querySelector('.scroll-progress');

function updateNavigationState() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progressValue = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progressValue}%`;

  let activeSection = sections[0]?.id || 'hero';

  sections.forEach((section) => {
    const top = section.offsetTop - 120;
    if (scrollTop >= top) {
      activeSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeSection}`;
    link.classList.toggle('active', isActive);
  });
}

window.addEventListener('scroll', updateNavigationState);
window.addEventListener('load', updateNavigationState);

// Counter animation
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.55 }
);

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const duration = 1400;
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    counter.textContent = value;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counter.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

counters.forEach((counter) => counterObserver.observe(counter));

// Back to top
const backToTop = document.querySelector('.scroll-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 360);
});

backToTop.addEventListener('click', (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cursor glow effect
const cursorGlow = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

// Contact form interaction
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.textContent = 'Message Sent';
  submitButton.disabled = true;
  contactForm.reset();
});
