const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const form = document.querySelector('#whatsapp-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name')?.toString().trim() || '';
    const phone = data.get('phone')?.toString().trim() || '';
    const business = data.get('business')?.toString().trim() || 'Not provided';
    const plan = data.get('plan')?.toString() || 'Not sure';
    const message = data.get('message')?.toString().trim() || 'Please suggest a suitable plan.';

    const text = [
      'Hello Govidha Tax Associates,',
      '',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Business type: ${business}`,
      `Interested plan: ${plan}`,
      `Message: ${message}`
    ].join('\n');

    const url = `https://wa.me/917842766711?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
