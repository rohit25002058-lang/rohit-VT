/**
 * ROHIT NAIK PORTFOLIO — Main JavaScript
 * Handles: Theme, Navigation, Animations, EmailJS, Particles
 */

(function () {
  'use strict';

  /* ==========================================
     CONFIGURATION — Update EmailJS credentials
     ========================================== */
  const CONFIG = {
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',      // Replace with your EmailJS public key
      serviceId: 'YOUR_SERVICE_ID',      // Replace with your EmailJS service ID
      templateId: 'YOUR_TEMPLATE_ID'     // Replace with your EmailJS template ID
    },
    typing: {
      titles: [
        'Python Developer',
        'Data Analytics Enthusiast',
        'Aspiring Software Engineer',
        'Full Stack Developer'
      ],
      typeSpeed: 80,
      deleteSpeed: 40,
      pauseDuration: 2000
    }
  };

  /* --- DOM Elements --- */
  const loader = document.getElementById('loader');
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('theme-toggle');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  const typingEl = document.getElementById('typing-text');

  /* ==========================================
     LOADING SCREEN & PAGE TRANSITION
     ========================================== */
  function initLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.add('page-loaded');
      }, 800);
    });
  }

  /* ==========================================
     THEME TOGGLE (Dark / Light Mode)
     ========================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  /* ==========================================
     SCROLL PROGRESS BAR
     ========================================== */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
      scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }, { passive: true });
  }

  /* ==========================================
     STICKY NAV & BACK TO TOP
     ========================================== */
  function initScrollHandlers() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // Sticky nav shadow
      navbar.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      backToTop.classList.toggle('visible', scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================
     ACTIVE NAV LINK ON SCROLL
     ========================================== */
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    // Close mobile menu on link click
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const collapse = document.getElementById('navMenu');
        if (collapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(collapse)?.hide();
        }
      });
    });
  }

  /* ==========================================
     TYPING ANIMATION
     ========================================== */
  function initTypingEffect() {
    if (!typingEl) return;

    const { titles, typeSpeed, deleteSpeed, pauseDuration } = CONFIG.typing;
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        typingEl.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingEl.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentTitle.length) {
        delay = pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* ==========================================
     ANIMATED COUNTER (About Stats)
     ========================================== */
  function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    let animated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            counters.forEach((counter) => animateCounter(counter));
          }
        });
      },
      { threshold: 0.5 }
    );

    const statsSection = document.querySelector('#about');
    if (statsSection) observer.observe(statsSection);

    function animateCounter(el) {
      const target = parseFloat(el.getAttribute('data-count'));
      const isDecimal = el.hasAttribute('data-decimal');
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = isDecimal ? target.toFixed(1) : target;
        }
      }

      requestAnimationFrame(update);
    }
  }

  /* ==========================================
     SKILL PROGRESS BARS
     ========================================== */
  function initSkillBars() {
    const bars = document.querySelectorAll('.skill-progress');
    let animated = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            bars.forEach((bar) => {
              const width = bar.getAttribute('data-width');
              setTimeout(() => {
                bar.style.width = `${width}%`;
              }, 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.querySelector('#skills');
    if (skillsSection) observer.observe(skillsSection);
  }

  /* ==========================================
     PARTICLES.JS HERO BACKGROUND
     ========================================== */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: isDark ? '#6366F1' : '#4F46E5' },
        shape: { type: 'circle' },
        opacity: { value: 0.15, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#6366F1' : '#4F46E5',
          opacity: 0.1,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.3 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* ==========================================
     AOS (Animate On Scroll)
     ========================================== */
  function initAOS() {
    if (typeof AOS === 'undefined') return;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  /* ==========================================
     EMAILJS CONTACT FORM
     ========================================== */
  function initContactForm() {
    if (!contactForm) return;

    // Initialize EmailJS if credentials are configured
    if (CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        showFormStatus('Please fill in all fields.', 'error');
        return;
      }

      if (!isValidEmail(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
      }

      // Check if EmailJS is configured
      if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
        showFormStatus(
          'EmailJS is not configured yet. Please update credentials in js/script.js',
          'error'
        );
        return;
      }

      setLoading(true);

      try {
        await emailjs.send(CONFIG.emailjs.serviceId, CONFIG.emailjs.templateId, {
          from_name: name,
          from_email: email,
          subject: subject,
          message: message,
          to_name: 'Rohit Naik'
        });

        showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
        contactForm.reset();
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormStatus('Failed to send message. Please try again or email directly.', 'error');
      } finally {
        setLoading(false);
      }
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = `form-status show ${type}`;
    setTimeout(() => formStatus.classList.remove('show'), 5000);
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.querySelector('.btn-text').classList.toggle('d-none', loading);
    submitBtn.querySelector('.btn-loading').classList.toggle('d-none', !loading);
  }

  /* ==========================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ==========================================
     LAZY LOADING FALLBACK
     ========================================== */
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) return;

    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  /* ==========================================
     INITIALIZE ALL MODULES
     ========================================== */
  function init() {
    initLoader();
    initTheme();
    initScrollProgress();
    initScrollHandlers();
    initActiveNav();
    initTypingEffect();
    initCounters();
    initSkillBars();
    initParticles();
    initAOS();
    initContactForm();
    initSmoothScroll();
    initLazyLoad();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
