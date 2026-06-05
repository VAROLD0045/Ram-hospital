const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });
}

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const invalid = [...formData.entries()].some(([, value]) => !value.toString().trim());
    if (invalid) {
      alert('Please complete all required fields before submitting.');
      return;
    }
    form.reset();
    alert('Thank you! Your appointment request has been received. We will contact you soon.');
  });
}

const smoothLinks = document.querySelectorAll('a[href^="#"]');
for (const link of smoothLinks) {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}
