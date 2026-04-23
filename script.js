/* ============================================
   MERIDIAN ESTATES — Premium JS
   ============================================ */

   (function () {
    'use strict';
  
    // ─── NAV SCROLL ───
    const nav = document.getElementById('nav');
    let lastY = 0;
  
    function handleNavScroll() {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 60);
      lastY = y;
    }
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  
    // ─── MOBILE NAV ───
    const hamburger = document.getElementById('hamburger');
    let mobileNav = null;
  
    hamburger.addEventListener('click', () => {
      if (!mobileNav) {
        mobileNav = document.createElement('div');
        mobileNav.className = 'mobile-nav';
        const links = [
          ['#properties', 'Properties'],
          ['#about', 'About'],
          ['#testimonials', 'Reviews'],
          ['#process', 'Process'],
          ['#contact', 'Get Started'],
        ];
        links.forEach(([href, label]) => {
          const a = document.createElement('a');
          a.href = href;
          a.textContent = label;
          a.addEventListener('click', closeMobileNav);
          mobileNav.appendChild(a);
        });
        const closeBtn = document.createElement('button');
        closeBtn.style.cssText = 'position:absolute;top:24px;right:28px;background:none;border:none;cursor:pointer;color:#fff;font-size:1.5rem;';
        closeBtn.innerHTML = '✕';
        closeBtn.addEventListener('click', closeMobileNav);
        mobileNav.appendChild(closeBtn);
        document.body.appendChild(mobileNav);
      }
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });
  
    function closeMobileNav() {
      if (mobileNav) {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      }
    }
  
    // ─── HERO PARALLAX ───
    const heroBg = document.getElementById('heroBg');
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;
    let rafId = null;
  
    document.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX = (e.clientX - cx) / cx;
      mouseY = (e.clientY - cy) / cy;
    });
  
    function animateParallax() {
      if (!heroBg) return;
      targetX += (mouseX - targetX) * 0.035;
      targetY += (mouseY - targetY) * 0.035;
      const tx = targetX * 18;
      const ty = targetY * 12;
      heroBg.style.transform = `translate(${tx}px, ${ty}px) scale(1.08)`;
      rafId = requestAnimationFrame(animateParallax);
    }
    animateParallax();
  
    // ─── INTERSECTION OBSERVER REVEAL ───
    const revealEls = document.querySelectorAll('.reveal-fade, .reveal-up');
  
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
  
    revealEls.forEach((el) => revealObserver.observe(el));
  
    // ─── HERO IMMEDIATE REVEAL ───
    // Hero items reveal on load
    const heroReveal = document.querySelectorAll('.hero .reveal-fade, .hero .reveal-up');
    setTimeout(() => {
      heroReveal.forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 120);
      });
    }, 200);
  
    // ─── STAGGERED CARD REVEALS ───
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const parent = entry.target;
            const cards = parent.querySelectorAll('.prop-card, .why-card, .testi-card, .process-step');
            cards.forEach((card, i) => {
              setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
              }, i * 100);
            });
            staggerObserver.unobserve(parent);
          }
        });
      },
      { threshold: 0.1 }
    );
  
    ['.properties-grid', '.why-grid', '.testi-grid', '.process-steps'].forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) staggerObserver.observe(el);
    });
  
    // Apply base styles for stagger targets
    document.querySelectorAll('.prop-card, .why-card, .testi-card, .process-step').forEach((el) => {
      if (!el.closest('.hero')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease, background 0.4s ease, border-color 0.4s ease';
      }
    });
  
    // ─── FORM ───
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
  
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
  
        // Validation
        let valid = true;
        const required = form.querySelectorAll('[required]');
        required.forEach((field) => {
          const group = field.closest('.form-group');
          const line = group?.querySelector('.form-line');
          if (!field.value.trim()) {
            valid = false;
            if (line) {
              line.style.setProperty('--line-color', '#ef4444');
              line.style.background = '#ef4444';
              setTimeout(() => {
                line.style.background = '';
              }, 2000);
            }
            field.focus();
          }
        });
  
        if (!valid) return;
  
        // Email validation
        const emailField = form.querySelector('[type="email"]');
        if (emailField && !validateEmail(emailField.value)) {
          const line = emailField.closest('.form-group')?.querySelector('.form-line');
          if (line) {
            line.style.background = '#ef4444';
            setTimeout(() => { line.style.background = ''; }, 2000);
          }
          emailField.focus();
          return;
        }
  
        // Success state
        submitBtn.disabled = true;
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSuccess = submitBtn.querySelector('.btn-success');
        const btnArrow = submitBtn.querySelector('.btn-arrow');
  
        submitBtn.style.transform = 'scale(0.97)';
        setTimeout(() => {
          submitBtn.style.transform = '';
          btnText.hidden = true;
          if (btnArrow) btnArrow.hidden = true;
          btnSuccess.hidden = false;
          submitBtn.classList.add('success');
        }, 300);
  
        // Reset after 4s
        setTimeout(() => {
          form.reset();
          btnText.hidden = false;
          btnSuccess.hidden = true;
          if (btnArrow) btnArrow.hidden = false;
          submitBtn.classList.remove('success');
          submitBtn.disabled = false;
        }, 4000);
      });
    }
  
    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
  
    // ─── SMOOTH ANCHOR SCROLL ───
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  
    // ─── BUTTON CLICK RIPPLE ───
    document.querySelectorAll('.btn-primary, .btn-outline, .btn-ghost').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height) * 2;
        ripple.style.cssText = `
          position:absolute;
          width:${size}px;height:${size}px;
          border-radius:50%;
          background:rgba(255,255,255,0.15);
          transform:scale(0);
          animation:rippleAnim 0.6s ease-out forwards;
          left:${e.clientX - rect.left - size / 2}px;
          top:${e.clientY - rect.top - size / 2}px;
          pointer-events:none;
        `;
        if (getComputedStyle(btn).position === 'static') {
          btn.style.position = 'relative';
        }
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });
  
    // Ripple keyframe
    if (!document.querySelector('#rippleStyle')) {
      const style = document.createElement('style');
      style.id = 'rippleStyle';
      style.textContent = `
        @keyframes rippleAnim {
          to { transform: scale(1); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  
    // ─── FLOATING SHAPES INTERACTION ───
    const floats = document.querySelectorAll('.float-shape');
    document.addEventListener('mousemove', (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;
      floats.forEach((f, i) => {
        const depth = (i + 1) * 8;
        f.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
      });
    });
  
    // ─── NUMBER COUNT-UP ───
    const statNums = document.querySelectorAll('.stat-num');
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    statNums.forEach((el) => countObserver.observe(el));
  
    // ─── PROPERTY CARD TILT ───
    document.querySelectorAll('.prop-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
        card.style.transition = 'transform 0.1s ease, box-shadow 0.4s ease';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease';
      });
    });
  
    // ─── TESTIMONIAL AUTO-FADE HINT ───
    // Subtle shimmer on testi cards when in view
    const testiObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
        }
      });
    }, { threshold: 0.3 });
    document.querySelectorAll('.testi-card').forEach((el) => testiObserver.observe(el));
  
    // ─── GRADIENT ANIMATED BG MOTION ───
    const ctaGrad = document.querySelector('.cta-gradient');
    let gradT = 0;
    function animateCtaGrad() {
      gradT += 0.003;
      if (ctaGrad) {
        const x1 = 20 + Math.sin(gradT) * 10;
        const x2 = 80 + Math.cos(gradT * 0.7) * 8;
        const y2 = 30 + Math.sin(gradT * 0.5) * 12;
        ctaGrad.style.background = `
          radial-gradient(ellipse at ${x1}% 50%, rgba(74,82,200,0.2) 0%, transparent 60%),
          radial-gradient(ellipse at ${x2}% ${y2}%, rgba(201,169,110,0.12) 0%, transparent 50%)
        `;
      }
      requestAnimationFrame(animateCtaGrad);
    }
    animateCtaGrad();
  
    // ─── CURSOR GLOW (desktop only) ───
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const glow = document.createElement('div');
      glow.style.cssText = `
        position:fixed;
        width:400px;height:400px;
        border-radius:50%;
        background:radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%);
        pointer-events:none;
        z-index:9999;
        transform:translate(-50%,-50%);
        transition:opacity 0.3s;
        mix-blend-mode:screen;
      `;
      document.body.appendChild(glow);
  
      let glowX = 0, glowY = 0;
      let tGlowX = 0, tGlowY = 0;
  
      document.addEventListener('mousemove', (e) => {
        tGlowX = e.clientX;
        tGlowY = e.clientY;
      });
  
      function animateGlow() {
        glowX += (tGlowX - glowX) * 0.08;
        glowY += (tGlowY - glowY) * 0.08;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
      }
      animateGlow();
    }
  
    // ─── PERFORMANCE: pause kenburns when offscreen ───
    const heroEl = document.querySelector('.hero');
    const heroObserver = new IntersectionObserver((entries) => {
      const bg = document.querySelector('.hero-bg-img');
      if (!bg) return;
      bg.style.animationPlayState = entries[0].isIntersecting ? 'running' : 'paused';
    }, { threshold: 0 });
    if (heroEl) heroObserver.observe(heroEl);
  
  })();