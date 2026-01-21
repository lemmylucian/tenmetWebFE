// Handle mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const body = document.body;
const navOverlay = document.querySelector('.nav-overlay');
const dropdownParents = document.querySelectorAll('.has-dropdown');
const allLinks = document.querySelectorAll('.nav-link, .dropdown-menu a');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = body.classList.toggle('nav-open');
    navToggle.classList.toggle('is-active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// Close nav when clicking overlay
if (navOverlay) {
  navOverlay.addEventListener('click', () => {
    body.classList.remove('nav-open');
    navToggle.classList.remove('is-active');
    navToggle.setAttribute('aria-expanded', 'false');
  });
}

// Dropdown behavior (click on smaller screens)
dropdownParents.forEach((parent) => {
  const link = parent.querySelector('.nav-link');

  link.addEventListener('click', (e) => {
    const isMobile = window.innerWidth <= 960;

    if (isMobile) {
      e.preventDefault(); // prevent navigation, toggle submenu
      parent.classList.toggle('open');
    }
    // On desktop, hover is enough; we don't need click behavior
  });
});

// Active state handling (for single-page prototype)
// On real multi-page site, set "active" server-side or via URL checking.
allLinks.forEach((link) => {
  link.addEventListener('click', () => {
    // Remove active from all
    allLinks.forEach((l) => l.classList.remove('active'));

    // Add to clicked
    link.classList.add('active');

    // If link is inside dropdown, also highlight its parent nav-link
    const parentDropdown = link.closest('.has-dropdown');
    if (parentDropdown) {
      const parentNavLink = parentDropdown.querySelector('> .nav-link');
      if (parentNavLink) {
        parentNavLink.classList.add('active');
      }
    }

    // On mobile, close the drawer when clicking a link (optional)
    if (window.innerWidth <= 960) {
      body.classList.remove('nav-open');
      navToggle.classList.remove('is-active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});
