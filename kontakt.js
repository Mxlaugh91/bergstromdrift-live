const contactForm = document.querySelector('.contact-form');
const testButton = contactForm.querySelector('button');
const contactMethod = contactForm.querySelector('#kontaktmate');
const phone = contactForm.querySelector('input[type="tel"]');
const statusMessage = contactForm.querySelector('.contact-status');

contactForm.addEventListener('submit', event => event.preventDefault());
contactForm.addEventListener('input', () => {
  phone.required = contactMethod.value === 'telefon';
  statusMessage.textContent = '';
});

testButton.addEventListener('click', () => {
  phone.required = contactMethod.value === 'telefon';
  if (contactForm.reportValidity()) {
    statusMessage.textContent = 'Skjemaet er riktig utfylt. Ingenting ble sendt.';
  }
});

testButton.hidden = false;
