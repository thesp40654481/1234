// ===== MAIN JS – Nam Hyung-ju Portfolio =====

// Nav Scroll Effect
const nav = document.querySelector('.apple-nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(255,255,255,0.9)';
  } else {
    nav.style.background = 'rgba(255,255,255,0.8)';
  }
});

// Reveal Animation
const revealElements = document.querySelectorAll('.product-card, .feature-item, .stat-item, .board-card');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 50);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Add CSS for reveal if not already there
const style = document.createElement('style');
style.textContent = `
  .product-card, .feature-item, .stat-item, .board-card {
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .visible { opacity: 1 !important; transform: translateY(0) !important; }
`;
document.head.appendChild(style);

revealElements.forEach(el => revealObserver.observe(el));

// Mobile Nav Toggle (Optional for future expansion)
console.log("Nam Hyung-ju Portfolio initialized.");
