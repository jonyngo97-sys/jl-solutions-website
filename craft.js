/* Shared motion for every page. Progressive enhancement:
   without JS, or with prefers-reduced-motion, nothing is hidden. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    document.querySelectorAll('.film-card video').forEach(video => {
      video.removeAttribute('autoplay');
      video.pause();
    });
  }

  const header = document.querySelector('.header, .legal-header');
  if (header) {
    const mark = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    mark();
    window.addEventListener('scroll', mark, { passive: true });
  }

  const materialImage = document.querySelector('[data-material-image]');
  if (materialImage && !reduce) {
    document.querySelectorAll('[data-material]').forEach(button => {
      button.addEventListener('click', () => {
        materialImage.classList.add('is-swapping');
        const done = () => materialImage.classList.remove('is-swapping');
        materialImage.addEventListener('load', done, { once: true });
        window.setTimeout(done, 380);
      });
    });
  }

  if (reduce) return;

  const parallaxQuery = window.matchMedia('(pointer: fine) and (min-width: 900px)');
  const hero = document.querySelector('.editorial-home .ed-hero');
  if (hero) {
    let heroTick = false;
    const paintHero = () => {
      heroTick = false;
      const span = hero.offsetHeight || 1;
      const progress = Math.max(0, Math.min(1, window.scrollY / (span * 0.85)));
      hero.style.setProperty('--hero-y', progress.toFixed(3));
    };
    window.addEventListener('scroll', () => {
      if (!heroTick) {
        heroTick = true;
        window.requestAnimationFrame(paintHero);
      }
    }, { passive: true });
    paintHero();
  }

  const frames = [...document.querySelectorAll('.engraving-hero figure, .photo-layout .stock-feature, .product-photo')];
  if (parallaxQuery.matches && frames.length) {
    let ticking = false;
    const paint = () => {
      ticking = false;
      const vh = window.innerHeight;
      frames.forEach(frame => {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) return;
        const shift = Math.max(-16, Math.min(16, (rect.top - vh * 0.4) * -0.04));
        frame.style.translate = '0 ' + shift.toFixed(2) + 'px';
      });
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(paint);
      }
    }, { passive: true });
    paint();
  }

  /* Homepage reveals are owned by studio-motion.js. */
  if (document.body.classList.contains('editorial-home') || !('IntersectionObserver' in window)) return;

  const selector = [
    '.umbrella-grid article',
    '.feature-grid > div',
    '.case-grid article',
    '.physical-products > h2',
    '.use-cases .section-head',
    '.page-faq > h2',
    '.page-faq details',
    '.related-offers > h2',
    '.related-offers > div',
    '.process > .eyebrow',
    '.process > h2',
    '.legal-toc',
    '.legal-content section'
  ].join(',');

  const vh = window.innerHeight || document.documentElement.clientHeight;
  const groups = new Map();
  document.querySelectorAll(selector).forEach(el => {
    if (el.classList.contains('reveal') || el.closest('.reveal')) return;
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    const list = groups.get(el.parentElement) || [];
    list.push(el);
    groups.set(el.parentElement, list);
  });

  const targets = [];
  groups.forEach(list => {
    list.forEach((el, index) => {
      el.classList.add('craft-rv');
      if (index) el.style.setProperty('--craft-d', Math.min(index, 7) * 60 + 'ms');
      targets.push(el);
    });
  });
  if (!targets.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('craft-in');
      io.unobserve(el);
      const delay = parseInt(el.style.getPropertyValue('--craft-d'), 10) || 0;
      window.setTimeout(() => {
        el.classList.remove('craft-rv', 'craft-in');
        el.style.removeProperty('--craft-d');
      }, 1000 + delay);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });
  targets.forEach(el => io.observe(el));
})();
