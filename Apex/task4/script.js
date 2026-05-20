// Theme Toggle (shared across pages)
(function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  
  const html = document.documentElement;
  const savedTheme = localStorage.getItem('theme') || 'dark';
  
  html.setAttribute('data-theme', savedTheme);
  if (savedTheme === 'dark') toggle.classList.add('dark');
  
  toggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    toggle.classList.toggle('dark');
    localStorage.setItem('theme', newTheme);
  });
})();

// Contact Form (only on contact.html)
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      alert('Thank you! Your message has been sent. I\'ll get back to you soon.');
      form.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
  
  // Input focus effects
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => input.parentElement.classList.add('focused'));
    input.addEventListener('blur', () => input.parentElement.classList.remove('focused'));
  });
})();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Navbar scroll effects
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(15, 14, 23, 0.95)';
  } else {
    navbar.style.background = 'rgba(255, 255, 255, 0.05)';
  }
});

// Active nav link tracking (for single-page sections)
const observerOptions = {
  threshold: 0.3,
  rootMargin: '-50px 0px -20% 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, observerOptions);

// Observe sections on pages that have them
document.querySelectorAll('section[id]').forEach(section => {
  sectionObserver.observe(section);
});

// Page-specific animations
(function initPageAnimations() {
  // Profile pic animation
  const profilePics = document.querySelectorAll('.profile-pic, .profile-pic-large');
  profilePics.forEach(pic => {
    pic.style.opacity = '0';
    pic.style.transform = 'translateY(30px)';
    setTimeout(() => {
      pic.style.transition = 'all 0.8s ease';
      pic.style.opacity = '1';
      pic.style.transform = 'translateY(0)';
    }, 300);
  });
  
  // Stats counter animation
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.textContent);
    let count = 0;
    const increment = target / 100;
    const updateCount = () => {
      count += increment;
      if (count < target) {
        stat.textContent = Math.floor(count) + '+';
        requestAnimationFrame(updateCount);
      } else {
        stat.textContent = target + '+';
      }
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          updateCount();
          observer.unobserve(entry.target);
        }
      });
    });
    observer.observe(stat.parentElement);
  });
  
  // Project cards stagger animation
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    setTimeout(() => {
      card.style.transition = 'all 0.6s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
  });
})();

