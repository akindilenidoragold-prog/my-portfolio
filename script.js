const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-navigation');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    primaryNav.classList.toggle('show');
  });
}

// Close nav when focus leaves or on resize
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    primaryNav.classList.remove('show');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

// Close mobile nav when a link is clicked
document.querySelectorAll('#primary-navigation a').forEach(link => {
  link.addEventListener('click', () => {
    if (primaryNav.classList.contains('show')) {
      primaryNav.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Simple contact form handling
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value || 'there';
    alert(`Thanks ${name}! I received your message and will reply shortly.`);
    form.reset();
  });
}
