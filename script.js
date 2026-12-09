const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
}

const messageForm = document.querySelector('#quick-message');

if (messageForm) {
  messageForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!messageForm.reportValidity()) return;

    const formData = new FormData(messageForm);
    const recipient = 'khallonp0@gmail.com';
    const subject = `KCA Creative enquiry from ${formData.get('name')}`;
    const body = [
      `Name: ${formData.get('name')}`,
      `Email: ${formData.get('email')}`,
      `Service: ${formData.get('service') || 'Not specified'}`,
      '',
      String(formData.get('message'))
    ].join('\n');

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
