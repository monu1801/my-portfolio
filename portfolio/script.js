'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ========================================================================
     1. SCROLL PROGRESS & BACK TO TOP
     ======================================================================== */
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  const updateScrollProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    }
  };

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* ========================================================================
     2. MOBILE MENU TOGGLE
     ======================================================================== */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = (forceClose = false) => {
    if (!mobileMenu || !mobileMenuBtn) return;
    const isHidden = mobileMenu.classList.contains('hidden');
    const shouldOpen = forceClose ? false : isHidden;

    mobileMenu.classList.toggle('hidden', !shouldOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
    iconOpen?.classList.toggle('hidden', shouldOpen);
    iconClose?.classList.toggle('hidden', !shouldOpen);
  };

  mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* ========================================================================
     3. ACTIVE NAVIGATION HIGHLIGHTING & SCROLL REVEAL
     ======================================================================== */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    sections.forEach((sec) => navObserver.observe(sec));

    const revealElements = document.querySelectorAll('.reveal-up');
    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    }
  } else {
    document.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     4. CUSTOM CURSOR, HERO 3D PARALLAX & 3D TILT CARDS (DESKTOP ONLY)
     ======================================================================== */
  if (isFinePointer && !prefersReducedMotion) {
    const cursorGlow = document.getElementById('cursor-glow');
    const cursorDot = document.getElementById('cursor-dot');
    const heroStage = document.getElementById('hero-3d-stage');
    const parallaxItems = heroStage ? heroStage.querySelectorAll('[data-parallax]') : [];

    window.addEventListener(
      'mousemove',
      (e) => {
        if (cursorGlow) {
          cursorGlow.style.left = `${e.clientX}px`;
          cursorGlow.style.top = `${e.clientY}px`;
        }
        if (cursorDot) {
          cursorDot.style.left = `${e.clientX}px`;
          cursorDot.style.top = `${e.clientY}px`;
        }
      },
      { passive: true }
    );

    if (heroStage && parallaxItems.length > 0) {
      heroStage.addEventListener('mousemove', (e) => {
        const rect = heroStage.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;

        parallaxItems.forEach((item) => {
          const depth = parseFloat(item.getAttribute('data-parallax') || '0.04');
          const moveX = relX * depth;
          const moveY = relY * depth;
          if (item.classList.contains('hero-laptop-wrapper')) {
            item.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
          } else {
            item.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
          }
        });
      });

      heroStage.addEventListener('mouseleave', () => {
        parallaxItems.forEach((item) => {
          item.style.transform = item.classList.contains('hero-laptop-wrapper')
            ? 'translate(-50%, -50%)'
            : '';
        });
      });
    }

    // 3D Tilt Cards
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ========================================================================
     5. BACKGROUND PARTICLE CANVAS
     ======================================================================== */
  const canvas = document.getElementById('bg-particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = (canvas.width = window.innerWidth);
      let height = (canvas.height = window.innerHeight);
      const particleCount = Math.min(48, Math.floor(width / 30));

      const particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.6,
        color: Math.random() > 0.5 ? 'rgba(6, 182, 212, 0.5)' : 'rgba(139, 92, 246, 0.45)',
      }));

      window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      });

      const animateParticles = () => {
        ctx.clearRect(0, 0, width, height);
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        });
        requestAnimationFrame(animateParticles);
      };

      animateParticles();
    }
  }

  /* ========================================================================
     6. PROJECT DETAIL MODAL (EXACT RESUME DATA)
     ======================================================================== */
  const projectData = {
    travel: {
      badge: 'Academic Project • 2024',
      title: 'Travel Automation System',
      description:
        'Developed an automation system for managing travel bookings, customer records, and payments. Used Python for backend logic, MySQL for database storage, and HTML/CSS for basic interface design.',
      features: [
        'User registration',
        'Ticket booking',
        'Booking cancellation',
        'Invoice generation',
        'Customer record management',
        'Database integration',
      ],
      technologies: ['C++', 'MySQL', 'HTML', 'CSS', 'Python'],
    },
    todo: {
      badge: 'Self-Learning Project • 2022–2024',
      title: 'To-Do List Application',
      description: 'Built a To-Do List application for task management.',
      features: [],
      technologies: ['Python'],
    },
    calculator: {
      badge: 'Self-Learning Project • 2022–2024',
      title: 'Calculator Application',
      description: 'Created a basic calculator using web technologies.',
      features: [],
      technologies: ['HTML', 'CSS', 'JavaScript'],
    },
    mysql: {
      badge: 'Self-Learning Project • 2022–2024',
      title: 'Python-MySQL Integration',
      description: 'Explored database connectivity through Python-MySQL integration.',
      features: [],
      technologies: ['Python', 'MySQL'],
    },
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeaturesWrap = document.getElementById('modal-features-wrap');
  const modalFeatures = document.getElementById('modal-features');
  const modalTech = document.getElementById('modal-tech');

  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    modalFeatures.innerHTML = '';
    if (data.features.length > 0) {
      modalFeaturesWrap.classList.remove('hidden');
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.className = 'flex items-center gap-2';
        li.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-cyanPrimary shrink-0"></span><span>${feat}</span>`;
        modalFeatures.appendChild(li);
      });
    } else {
      modalFeaturesWrap.classList.add('hidden');
    }

    modalTech.innerHTML = '';
    data.technologies.forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'tech-pill';
      span.textContent = tech;
      modalTech.appendChild(span);
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project');
      if (key) openModal(key);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  /* ========================================================================
     7. COPY EMAIL & CONTACT FORM VALIDATION
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'monuvip2k18@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyEmailBtn.textContent = 'monuvip2k18@gmail.com';
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  const showFeedback = (message, isError) => {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.className = `text-sm rounded-xl px-4 py-3 ${
      isError
        ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
        : 'bg-emeraldAccent/15 text-emeraldAccent border border-emeraldAccent/30'
    }`;
  };

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value.trim() || '';
    const email = document.getElementById('contact-email')?.value.trim() || '';
    const subject = document.getElementById('contact-subject')?.value.trim() || '';
    const message = document.getElementById('contact-message')?.value.trim() || '';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      showFeedback('Please fill in all fields before composing your email.', true);
      return;
    }

    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', true);
      return;
    }

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailtoUrl = `mailto:monuvip2k18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    showFeedback('Opening your email client with the pre-filled message...', false);
    window.location.href = mailtoUrl;
  });
});
