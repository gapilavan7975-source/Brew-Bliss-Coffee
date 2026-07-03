const navLinks = document.querySelectorAll('.nav-link');
const orderButtons = document.querySelectorAll('.order-btn');
const heroOrderButton = document.querySelector('#heroOrderBtn');
const toastContainer = document.querySelector('#toastContainer');
const contactForm = document.querySelector('#contactForm');
const formFeedback = document.querySelector('#formFeedback');

const menuItems = [
  'Espresso',
  'Cappuccino',
  'Latte',
  'Cold Brew',
  'Mocha',
  'Chai Latte',
  'Americano',
  'Flat White',
  'Cortado',
  'Affogato'
];

function smoothScroll(event) {
  event.preventDefault();
  const targetId = event.currentTarget.getAttribute('href').slice(1);
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    targetElement.focus({ preventScroll: true });
  }
}

function createToast(message) {
  const toast = document.createElement('section');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.innerHTML = `
    <div class="toast__header">
      <strong class="toast__title">Order confirmed</strong>
      <button type="button" class="toast__close" aria-label="Dismiss notification">×</button>
    </div>
    <p class="toast__message">${message}</p>
  `;

  toastContainer.appendChild(toast);
  const closeButton = toast.querySelector('.toast__close');
  closeButton.addEventListener('click', () => toast.remove());

  setTimeout(() => {
    toast.remove();
  }, 2500);
}

function handleOrder(button, itemName) {
  if (button.disabled) return;
  button.disabled = true;
  button.classList.add('order-loading');
  button.innerHTML = `<span>Ordering</span><span class="spinner" aria-hidden="true"></span>`;

  setTimeout(() => {
    button.classList.remove('order-loading');
    button.disabled = false;
    button.innerHTML = button.dataset.label;
    createToast(`Thanks! Your order for ${itemName} is noted.`);
  }, 1200);
}

orderButtons.forEach((button) => {
  button.dataset.label = button.textContent.trim();
  button.addEventListener('click', () => handleOrder(button, button.dataset.item));
});

heroOrderButton.addEventListener('click', () => {
  const primaryItem = menuItems[0];
  const firstMenuButton = document.querySelector('.order-btn');
  if (firstMenuButton) {
    handleOrder(firstMenuButton, primaryItem);
  } else {
    createToast(`Thanks! Your order for ${primaryItem} is noted.`);
  }
});

navLinks.forEach(link => {
  link.addEventListener('click', smoothScroll);
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formFeedback.textContent = '';

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    formFeedback.textContent = 'Please fill in all fields before sending.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formFeedback.textContent = 'Please use a valid email address.';
    return;
  }

  contactForm.querySelector('button[type="submit"]').disabled = true;
  formFeedback.textContent = 'Sending message...';

  setTimeout(() => {
    formFeedback.textContent = 'Thanks! We’ll get back to you soon.';
    contactForm.reset();
    contactForm.querySelector('button[type="submit"]').disabled = false;
  }, 1200);
});

const revealElements = document.querySelectorAll('.hidden-reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((el) => observer.observe(el));
