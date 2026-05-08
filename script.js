/* ═══════════════════════════════════════════
   VOID — Script: Animations & Interactions
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── LOADING SCREEN ── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('done');
      document.body.style.overflow = '';
      initRevealAnimations();
    }, 1800);
  });
  document.body.style.overflow = 'hidden';

  /* ── CUSTOM CURSOR ── */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover detection for interactive elements
  const hoverTargets = 'a, button, .showcase-item, .system-card, .case-cta';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) document.body.classList.remove('cursor-hover');
  });

  /* ── NAVIGATION SCROLL STATE ── */
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = y;
  }, { passive: true });

  /* ── SMOOTH SCROLL FOR NAV LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id === '#') return;
      e.preventDefault();
      const target = document.querySelector(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── INTERSECTION OBSERVER REVEAL ── */
  function initRevealAnimations() {
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-img');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = parseInt(el.dataset.delay || 0) * 150;
          setTimeout(() => el.classList.add('visible'), delay);
          observer.unobserve(el);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ── HERO PARALLAX ON MOUSE ── */
  const heroGlow = document.querySelector('.hero-glow');
  const heroContent = document.querySelector('.hero-content');

  document.addEventListener('mousemove', (e) => {
    const cx = (e.clientX / window.innerWidth - 0.5) * 2;
    const cy = (e.clientY / window.innerHeight - 0.5) * 2;

    if (heroGlow) {
      heroGlow.style.transform =
        `translate(calc(-50% + ${cx * 30}px), calc(-50% + ${cy * 30}px))`;
    }
    if (heroContent) {
      heroContent.style.transform =
        `translate(${cx * -6}px, ${cy * -6}px)`;
    }
  });

  /* ── SHOWCASE IMAGE PARALLAX ON HOVER ── */
  document.querySelectorAll('.showcase-item').forEach((item) => {
    const img = item.querySelector('img');
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      img.style.transform = `scale(1.05) translate(${x * -10}px, ${y * -10}px)`;
    });
    item.addEventListener('mouseleave', () => {
      img.style.transform = '';
    });
  });

  /* ── REEL PLAY BUTTON INTERACTION ── */
  const reelPlay = document.getElementById('reel-play');
  if (reelPlay) {
    reelPlay.addEventListener('click', () => {
      reelPlay.style.transform = 'translate(-50%,-50%) scale(0.9)';
      setTimeout(() => {
        reelPlay.style.transform = 'translate(-50%,-50%) scale(1)';
      }, 200);
    });
  }

  /* ── MAGNETIC BUTTON EFFECT FOR CTA ── */
  const ctaBtn = document.getElementById('cta-button');
  if (ctaBtn) {
    ctaBtn.addEventListener('mousemove', (e) => {
      const rect = ctaBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      ctaBtn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });
    ctaBtn.addEventListener('mouseleave', () => {
      ctaBtn.style.transform = '';
    });
  }

  /* ── FLOATING PARTICLES IN HERO ── */
  const hero = document.getElementById('hero');
  if (hero) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;';
    hero.insertBefore(canvas, hero.firstChild);
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const count = 80;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.5 + 0.8,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(79, 209, 255, ${p.alpha})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(79, 209, 255, ${p.alpha})`;
        ctx.fill();
        ctx.shadowBlur = 0; // reset for next frame
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }
  /* ── LANGUAGE SWITCHER ── */
  const translations = {
    'en': {
      'nav-work': 'Work',
      'nav-systems': 'Systems',
      'nav-process': 'Process',
      'nav-contact': 'Contact',
      'hero-label': 'Cinematic AI Commercial Studio',
      'hero-title': 'VOID',
      'hero-sub': 'We craft cinematic worlds, commercial visuals,<br>and luxury brand experiences through AI.',
      'hero-meta-1': 'EST. 2024',
      'hero-meta-2': 'AI CINEMA &mdash; BRAND WORLDS',
      'work-label': 'Selected Work',
      'work-count': '04 Projects',
      'showcase-cat-1': 'Automotive Campaign',
      'showcase-cat-2': 'Luxury Fragrance',
      'showcase-cat-3': 'Spatial Narrative',
      'showcase-cat-4': 'Fashion Editorial',
      'reel-label': 'Motion Reel',
      'reel-tag': 'VOID REEL — 2024',
      'systems-label': 'Creative Systems',
      'systems-intro': 'The architecture behind our visual language.',
      'sys-1-title': 'AI Cinematics',
      'sys-1-desc': 'Photorealistic motion generated through neural rendering and cinematic direction.',
      'sys-2-title': 'Product Campaigns',
      'sys-2-desc': 'Commercial visuals that elevate brand perception beyond conventional photography.',
      'sys-3-title': 'Brand Worlds',
      'sys-3-desc': 'Immersive digital environments crafted for luxury experiences and spatial narratives.',
      'sys-4-title': 'Motion Design',
      'sys-4-desc': 'Kinetic typography, abstract visual systems, and fluid motion identity.',
      'cases-label': 'Case Studies',
      'case-1-cat': 'Automotive · AI Cinema',
      'case-1-desc': 'A cinematic exploration of form and movement. We crafted a visual language that merges automotive precision with ethereal atmospherics — produced entirely through AI generation and neural compositing.',
      'case-1-cta': 'View Project <span class="arrow">&rarr;</span>',
      'case-2-cat': 'Luxury · Brand World',
      'case-2-desc': 'Crafting a digital universe for a luxury watch brand. Every surface, every reflection, every particle of light was designed to evoke the weight and precision of mechanical mastery.',
      'case-2-cta': 'View Project <span class="arrow">&rarr;</span>',
      'process-label': 'Process',
      'proc-1-title': 'VISION',
      'proc-1-desc': 'Understanding the emotional core of your brand and the visual ambition that drives it.',
      'proc-2-title': 'CONCEPT',
      'proc-2-desc': 'Translating vision into visual systems, mood architectures, and narrative frameworks.',
      'proc-3-title': 'CREATION',
      'proc-3-desc': 'Rendering cinematic worlds through AI, neural compositing, and meticulous art direction.',
      'proc-4-title': 'DELIVERY',
      'proc-4-desc': 'Final production, color grading, and asset delivery — ready for any medium or scale.',
      'cta-label': 'Ready to begin?',
      'cta-title-1': 'Let\'s create something',
      'cta-title-2': 'extraordinary.',
      'cta-btn': 'Begin a conversation'
    },
    'ar': {
      'nav-work': 'أعمالنا',
      'nav-systems': 'الأنظمة',
      'nav-process': 'العملية',
      'nav-contact': 'تواصل معنا',
      'hero-label': 'استوديو إعلانات سينمائي بالذكاء الاصطناعي',
      'hero-title': 'ڤويد',
      'hero-sub': 'نصنع عوالم سينمائية، ومرئيات تجارية،<br>وتجارب للعلامات التجارية الفاخرة عبر الذكاء الاصطناعي.',
      'hero-meta-1': 'تأسس عام ٢٠٢٤',
      'hero-meta-2': 'سينما الذكاء الاصطناعي — عوالم العلامات التجارية',
      'work-label': 'أعمال مختارة',
      'work-count': '٠٤ مشاريع',
      'showcase-cat-1': 'حملة سيارات',
      'showcase-cat-2': 'عطور فاخرة',
      'showcase-cat-3': 'سرد مكاني',
      'showcase-cat-4': 'افتتاحية أزياء',
      'reel-label': 'بكرة عرض',
      'reel-tag': 'بكرة عرض ڤويد — ٢٠٢٤',
      'systems-label': 'الأنظمة الإبداعية',
      'systems-intro': 'المعمارية خلف لغتنا البصرية.',
      'sys-1-title': 'سينمائيات الذكاء الاصطناعي',
      'sys-1-desc': 'حركة واقعية مولدة عبر العرض العصبي والإخراج السينمائي.',
      'sys-2-title': 'حملات المنتجات',
      'sys-2-desc': 'مرئيات تجارية ترتقي بإدراك العلامة التجارية وتتجاوز التصوير التقليدي.',
      'sys-3-title': 'عوالم العلامات التجارية',
      'sys-3-desc': 'بيئات رقمية غامرة مصممة للتجارب الفاخرة والسرد المكاني.',
      'sys-4-title': 'تصميم الحركة',
      'sys-4-desc': 'طباعة حركية، أنظمة بصرية مجردة، وهوية حركية سلسة.',
      'cases-label': 'دراسات الحالة',
      'case-1-cat': 'سيارات · سينما الذكاء الاصطناعي',
      'case-1-desc': 'استكشاف سينمائي للشكل والحركة. قمنا بصياغة لغة بصرية تدمج دقة السيارات مع الأجواء الأثيرية — تم إنتاجها بالكامل من خلال توليد الذكاء الاصطناعي والتركيب العصبي.',
      'case-1-cta': 'عرض المشروع <span class="arrow">&larr;</span>',
      'case-2-cat': 'رفاهية · عالم العلامة التجارية',
      'case-2-desc': 'صياغة كون رقمي لعلامة تجارية للساعات الفاخرة. تم تصميم كل سطح، وكل انعكاس، وكل جسيم ضوئي لاستحضار وزن ودقة الإتقان الميكانيكي.',
      'case-2-cta': 'عرض المشروع <span class="arrow">&larr;</span>',
      'process-label': 'العملية',
      'proc-1-title': 'الرؤية',
      'proc-1-desc': 'فهم الجوهر العاطفي لعلامتك التجارية والطموح البصري الذي يدفعها.',
      'proc-2-title': 'المفهوم',
      'proc-2-desc': 'ترجمة الرؤية إلى أنظمة بصرية، ومعماريات مزاجية، وأطر سردية.',
      'proc-3-title': 'الابتكار',
      'proc-3-desc': 'عرض العوالم السينمائية عبر الذكاء الاصطناعي، والتركيب العصبي، والإخراج الفني الدقيق.',
      'proc-4-title': 'التسليم',
      'proc-4-desc': 'الإنتاج النهائي، وتدرج الألوان، وتسليم الأصول — جاهزة لأي وسيط أو نطاق.',
      'cta-label': 'جاهز للبدء؟',
      'cta-title-1': 'دعنا نصنع شيئًا',
      'cta-title-2': 'استثنائيًا.',
      'cta-btn': 'ابدأ محادثة'
    }
  };

  const elements = {
    'nav-work': document.getElementById('nav-work'),
    'nav-systems': document.getElementById('nav-systems'),
    'nav-process': document.getElementById('nav-process'),
    'nav-contact': document.getElementById('nav-contact'),
    'hero-label': document.querySelector('.hero-label'),
    'hero-title': document.querySelector('.hero-title'),
    'hero-sub': document.querySelector('.hero-sub'),
    'hero-meta-1': document.querySelector('.hero-meta-item:nth-child(1)'),
    'hero-meta-2': document.querySelector('.hero-meta-item:nth-child(2)'),
    'work-label': document.querySelector('#work .section-label'),
    'work-count': document.querySelector('#work .section-count'),
    'showcase-cat-1': document.querySelector('#showcase-meridian .showcase-cat'),
    'showcase-cat-2': document.querySelector('#showcase-noir .showcase-cat'),
    'showcase-cat-3': document.querySelector('#showcase-architect .showcase-cat'),
    'showcase-cat-4': document.querySelector('#showcase-eclipse .showcase-cat'),
    'reel-label': document.querySelector('#reel .section-label'),
    'reel-tag': document.querySelector('.reel-label'),
    'systems-label': document.querySelector('#systems .section-label'),
    'systems-intro': document.querySelector('.systems-intro'),
    'sys-1-title': document.querySelector('#system-cinematics .system-title'),
    'sys-1-desc': document.querySelector('#system-cinematics .system-desc'),
    'sys-2-title': document.querySelector('#system-campaigns .system-title'),
    'sys-2-desc': document.querySelector('#system-campaigns .system-desc'),
    'sys-3-title': document.querySelector('#system-worlds .system-title'),
    'sys-3-desc': document.querySelector('#system-worlds .system-desc'),
    'sys-4-title': document.querySelector('#system-motion .system-title'),
    'sys-4-desc': document.querySelector('#system-motion .system-desc'),
    'cases-label': document.querySelector('#cases .section-label'),
    'case-1-cat': document.querySelector('#case-phantom .case-cat'),
    'case-1-desc': document.querySelector('#case-phantom .case-desc'),
    'case-1-cta': document.querySelector('#case-phantom .case-cta'),
    'case-2-cat': document.querySelector('#case-obsidian .case-cat'),
    'case-2-desc': document.querySelector('#case-obsidian .case-desc'),
    'case-2-cta': document.querySelector('#case-obsidian .case-cta'),
    'process-label': document.querySelector('#process .section-label'),
    'proc-1-title': document.querySelector('#process-vision .process-title'),
    'proc-1-desc': document.querySelector('#process-vision .process-desc'),
    'proc-2-title': document.querySelector('#process-concept .process-title'),
    'proc-2-desc': document.querySelector('#process-concept .process-desc'),
    'proc-3-title': document.querySelector('#process-creation .process-title'),
    'proc-3-desc': document.querySelector('#process-creation .process-desc'),
    'proc-4-title': document.querySelector('#process-delivery .process-title'),
    'proc-4-desc': document.querySelector('#process-delivery .process-desc'),
    'cta-label': document.querySelector('.cta-label'),
    'cta-title-1': document.querySelector('.cta-title span:first-child'),
    'cta-title-2': document.querySelector('.cta-title--accent'),
    'cta-btn': document.querySelector('#cta-button span:first-child')
  };

  const langSwitch = document.getElementById('lang-switch');
  let currentLang = 'en';

  if (langSwitch) {
    langSwitch.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      langSwitch.textContent = currentLang === 'en' ? 'عربي' : 'EN';
      document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';
      document.documentElement.lang = currentLang;

      for (const key in elements) {
        if (elements[key]) {
          elements[key].innerHTML = translations[currentLang][key];
        }
      }
    });
  }
})();
