// Mobile navigation with accessible expanded state.
const menuButton = document.querySelector('.menu-btn');
const mobileNav = document.querySelector('.mobile-nav');
menuButton.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Data-driven driving mood selector: update image, title and description together.
const moods = {
  urban: {
    title: 'The Urban Athlete',
    description: 'A confident balance of agility, elegance and everyday versatility.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=85'
  },
  electric: {
    title: 'The Electric Pioneer',
    description: 'A progressive perspective with a clean, forward-looking electric spirit.',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85'
  },
  track: {
    title: 'The Track Inspired',
    description: 'A bold, focused attitude inspired by precision and performance.',
    image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1400&q=85'
  }
};
const configImage = document.querySelector('#config-image');
const configTitle = document.querySelector('#config-title');
const configDescription = document.querySelector('#config-description');
document.querySelectorAll('.option').forEach(button => {
  button.addEventListener('click', () => {
    const mood = moods[button.dataset.choice];
    document.querySelectorAll('.option').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    configImage.style.backgroundImage = `url("${mood.image}")`;
    configTitle.textContent = mood.title;
    configDescription.textContent = mood.description;
  });
});

// Friendly feedback when a visitor selects a vehicle enquiry arrow.
const toast = document.querySelector('.toast');
document.querySelectorAll('.arrow').forEach(link => link.addEventListener('click', () => {
  toast.textContent = 'Thanks for your interest. Use the contact section to start an enquiry.';
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}));
