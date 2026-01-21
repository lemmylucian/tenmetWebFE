// ========== DESKTOP + GENERAL NAV LOGIC ==========
const navToggle = document.querySelector('.nav-toggle');
const body = document.body;
const navOverlay = document.querySelector('.nav-overlay');
const dropdownParents = document.querySelectorAll('.has-dropdown');
const allLinks = document.querySelectorAll('.nav-link, .dropdown-menu a');

// Toggle drawer on small screens
if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('nav-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Close drawer when clicking overlay
if (navOverlay) {
  navOverlay.addEventListener('click', () => {
    body.classList.remove('nav-open');
    navToggle?.classList.remove('is-active');
    navToggle?.setAttribute('aria-expanded', 'false');
  });
}

// ========== MOBILE-SPECIFIC DROPDOWN LOGIC ==========
function isMobile() {
  return window.innerWidth <= 960;
}

// Handle dropdowns: click to open on mobile, hover is already handled in CSS for desktop
dropdownParents.forEach((parent) => {
  const link = parent.querySelector('.nav-link');

  link.addEventListener('click', (e) => {
    if (isMobile()) {
      e.preventDefault(); // prevent navigating, just toggle submenu
      parent.classList.toggle('open');
    }
  });
});

// Optional: close drawer after clicking a link on mobile
allLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (isMobile()) {
      body.classList.remove('nav-open');
      navToggle?.classList.remove('is-active');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
});
