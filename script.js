// =========================================================
// Brew & Bean — vanilla JS interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const yearEl = document.getElementById('year');
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  // ----- Footer year -----
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ----- Navbar background + back-to-top on scroll -----
  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('show', window.scrollY > 500);
    updateActiveLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Mobile menu toggle -----
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ----- Active link highlight based on section in view -----
  const sections = Array.from(document.querySelectorAll('section[id]'));

  function updateActiveLink() {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0] ? sections[0].id : '';

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });

    navLinkItems.forEach((link) => {
      const target = link.getAttribute('href').replace('#', '');
      link.classList.toggle('active-link', target === currentId);
    });
  }

  // ----- Back to top -----
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ----- Contact form (front-end only, no backend) -----
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();

      formNote.textContent = name
        ? `Thanks, ${name}! Your message has been noted. We'll get back to you soon.`
        : `Thanks! Your message has been noted. We'll get back to you soon.`;

      contactForm.reset();

      setTimeout(() => {
        formNote.textContent = '';
      }, 6000);
    });
  }
});
