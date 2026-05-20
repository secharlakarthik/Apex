/* ========== UTILITY FUNCTIONS ========== */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function typeWriter(element, text, speed = 50) {
  element.innerHTML = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

/* ========== NAVBAR & SCROLL EFFECTS ========== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('nav-scrolled', window.scrollY > 50);
  });

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Active nav link
  function updateActiveLink() {
    const scrollY = window.scrollY;
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`a[href="#${section.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink);
})();

/* ========== THEME TOGGLE ========== */
(function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const currentTheme = localStorage.getItem('theme') || 'light';

  if (currentTheme === 'dark') {
    html.setAttribute('data-theme', 'dark');
    toggle.classList.add('dark');
  }

  toggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    toggle.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  });
})();

/* ========== SCROLL REVEAL ========== */
(function initScrollReveal() {
  const revealElements = document.querySelectorAll('.slide-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));
})();

/* ========== PARTICLES ========== */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 3 + 1,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99, 102, 241, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });

    requestAnimationFrame(animate);
  }
  animate();
})();

/* ========== IMAGE CAROUSEL ========== */
(function initCarousel() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop', title: 'Mountain Peak', desc: 'Nature' },
    { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop', title: 'Ocean Waves', desc: 'Sea' },
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop', title: 'Forest Trail', desc: 'Adventure' },
    { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop', title: 'Sunset Beach', desc: 'Relax' },
    { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop', title: 'City Lights', desc: 'Urban' },
    { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop', title: 'Snow Peak', desc: 'Winter' }
  ];

  const track = document.getElementById('carouselTrack');
  const wrapper = document.getElementById('carouselWrapper');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsContainer = document.getElementById('carouselDots');
  
  let currentIndex = 0;
  let autoRotateInterval;

  // Create slides
  images.forEach((img, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.innerHTML = `
      <img src="${img.src}" alt="${img.title}" class="carousel-img" loading="lazy">
      <div class="carousel-caption">
        <h3>${img.title}</h3>
        <p>${img.desc}</p>
      </div>
    `;
    track.appendChild(slide);

    // Create dot
    const dot = document.createElement('span');
    dot.className = 'dot';
    dot.dataset.index = index;
    dotsContainer.appendChild(dot);
  });

  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.dot');

function updateCarousel() {
    const trackWidth = slides.length * 100;
    track.style.transform = `translateX(-${currentIndex * 100}%) rotateY(${currentIndex * 5}deg)`;
    
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });
    
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  }

  // Event listeners
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      currentIndex = index;
      updateCarousel();
    });
  });

  // Touch swipe
  let startX = 0;
  wrapper.addEventListener('touchstart', e => startX = e.touches[0].clientX);
  wrapper.addEventListener('touchend', e => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) nextSlide();
    if (endX - startX > 50) prevSlide();
  });

  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  });

  // Auto rotate
  autoRotateInterval = setInterval(nextSlide, 4000);

  wrapper.addEventListener('mouseenter', () => clearInterval(autoRotateInterval));
  wrapper.addEventListener('mouseleave', () => {
    autoRotateInterval = setInterval(nextSlide, 4000);
  });

  updateCarousel();
})();

/* ========== JOKES API ========== */
(function initJokes() {
  const fetchBtn = document.getElementById('fetchJokeBtn');
  const copyBtn = document.getElementById('copyJokeBtn');
  const setupEl = document.getElementById('jokeSetup');
  const punchlineEl = document.getElementById('jokePunchline');
  const card = document.getElementById('jokeCard');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const errorMessage = document.getElementById('errorMessage');

  let currentJoke = '';

  async function fetchJoke() {
    try {
      loadingSpinner.style.display = 'block';
      fetchBtn.disabled = true;
      errorMessage.style.display = 'none';
      punchlineEl.classList.remove('show');

      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      const joke = await response.json();

      setupEl.textContent = joke.setup;
      currentJoke = joke.punchline;
      
      setTimeout(() => {
        punchlineEl.textContent = currentJoke;
        punchlineEl.classList.add('show');
        copyBtn.disabled = false;
        loadingSpinner.style.display = 'none';
        fetchBtn.disabled = false;
        fetchBtn.textContent = 'New Joke';
      }, 1500);

    } catch (error) {
      console.error('Fetch error:', error);
      loadingSpinner.style.display = 'none';
      fetchBtn.disabled = false;
      errorMessage.textContent = 'Failed to fetch joke. Try again!';
      errorMessage.style.display = 'block';
    }
  }

  function copyJoke() {
    navigator.clipboard.writeText(`${setupEl.textContent}\n${currentJoke}`);
    const originalText = copyBtn.textContent;
    copyBtn.textContent = 'Copied!';
    copyBtn.style.background = 'var(--success)';
    setTimeout(() => {
      copyBtn.textContent = originalText;
      copyBtn.style.background = '';
    }, 2000);
  }

  fetchBtn.addEventListener('click', fetchJoke);
  copyBtn.addEventListener('click', copyJoke);

  // Initial load
  fetchJoke();
})();

