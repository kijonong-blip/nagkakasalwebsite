// Mark the page as JavaScript-enabled so CSS can hide reveal elements only when this runs.
document.documentElement.classList.add('js');

// Mobile navigation
const menuButton = document.querySelector('.menu');
const navigation = document.querySelector('.links');

menuButton?.addEventListener('click', () => {
  const isOpen = navigation?.classList.toggle('open') ?? false;
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) menuButton.textContent = '☰';
  });
});

// Scroll reveal: sections and cards fade up as they enter the screen.
// The hero is excluded because it animates on load.
const revealTargets = document.querySelectorAll(
  '.section-head, .intro-grid, .card, .service, .gallery img, .contact-grid > div, .contact-box'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    // Small stagger for grouped items such as cards
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    observer.observe(el);
  });
} else {
  // Older browsers: show everything immediately
  revealTargets.forEach(el => el.classList.add('in'));
}
