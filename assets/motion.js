/* QUIPO — animações de entrada e movimento (GSAP + ScrollTrigger, hospedados em assets/vendor).
   Só transform/opacity/clip-path. Respeita prefers-reduced-motion. Sem GSAP o site continua visível. */
(() => {
  const root = document.documentElement;
  const show = () => root.classList.remove('js-anim');
  if (!window.gsap || !window.ScrollTrigger || matchMedia('(prefers-reduced-motion: reduce)').matches) { show(); return; }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out', duration: .9 });
  const q = (s, r = document) => [...r.querySelectorAll(s)];
  const small = () => innerWidth < 700;

  // Movimento contínuo e leve; só roda enquanto a seção está na tela.
  function floatLoop(targets, trigger, amp = 8) {
    if (!targets.length) return;
    const t = gsap.to(targets, {
      x: `random(-${amp},${amp})`, y: `random(-${amp},${amp})`, rotation: 'random(-8,8)',
      duration: 'random(2.6,4.2)', ease: 'sine.inOut', repeat: -1, yoyo: true, repeatRefresh: true,
      paused: true, stagger: { each: .3, from: 'random' }
    });
    ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top', onToggle: s => (s.isActive ? t.play() : t.pause()) });
  }

  try {
    /* ---------- HERO / HEADER ---------- */
    const intro = gsap.timeline();
    intro
      .fromTo('.site-header', { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, clearProps: 'transform' }, 0)
      .fromTo('.hero-line', { y: 64, opacity: 0 }, { y: 0, opacity: 1, duration: 1.05, stagger: .14, clearProps: 'transform' }, .1)
      .fromTo('.hero-shape', { scale: 0, rotation: -90, opacity: 0, transformOrigin: '50% 50%' },
        { scale: 1, rotation: 0, opacity: 1, duration: .9, ease: 'back.out(1.8)', stagger: .16 }, .5)
      .fromTo('.hero-bottom > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .12, clearProps: 'transform' }, .95)
      .fromTo('.app-nav', { yPercent: 130, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }, 1.2)
      .add(() => floatLoop(q('.hero-shape'), '.hero', 6));
    show();

    if (q('.hero').length) {
      gsap.to('.hero h1', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 } });
      gsap.to('.hero-bottom', { yPercent: -35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .5 } });
    }

    /* ---------- SECCIONES DE TEXTO (intro, estudio, quiénes somos) ---------- */
    q('.studio-section, .about-text').forEach(sec => {
      const label = sec.querySelector('.section-label'), h2 = sec.querySelector('h2'), soft = h2 && h2.querySelector('.soft');
      const paras = q('.studio-body p, .studio-signature', sec), shape = q('.studio-shape', sec);
      const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 72%', once: true } });
      if (label) tl.from(label, { y: 20, opacity: 0, duration: .7, clearProps: 'transform' }, 0);
      if (h2) tl.from(h2, { y: 56, opacity: 0, duration: 1, clearProps: 'transform' }, .08);
      if (soft) tl.from(soft, { opacity: 0, duration: .9 }, .5);
      if (paras.length) tl.from(paras, { y: 32, opacity: 0, duration: .8, stagger: .12, clearProps: 'transform' }, .35);
      if (shape.length) tl.from(shape, { scale: 0, rotation: -70, transformOrigin: '50% 50%', duration: .9, ease: 'back.out(1.7)' }, .2)
        .add(() => floatLoop(shape, sec, 6));
    });

    /* ---------- SERVICIOS ---------- */
    const sv = document.querySelector('.services-section');
    if (sv) {
      const paths = q('.shape-composition path', sv);
      gsap.timeline({ scrollTrigger: { trigger: sv, start: 'top 72%', once: true } })
        .from(sv.querySelector('.section-label'), { y: 20, opacity: 0, duration: .7, clearProps: 'transform' }, 0)
        .from(sv.querySelector('.services-heading h2'), { y: 50, opacity: 0, duration: 1, clearProps: 'transform' }, .08)
        .from(paths, { scale: 0, rotation: -80, transformOrigin: '50% 50%', duration: .9, ease: 'back.out(1.7)', stagger: .12 }, .3)
        .from(q('.services-list details', sv), { y: 36, opacity: 0, duration: .8, stagger: .1, clearProps: 'transform' }, .25)
        .add(() => floatLoop(paths, sv, 5));
      q('.services-list details').forEach(d => d.addEventListener('toggle', () => {
        if (d.open) gsap.fromTo(d.querySelector('.service-content'), { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: .5, clearProps: 'transform,opacity' });
      }));
    }

    /* ---------- CARROSSÉIS (portafolio, logotipos, gráfico, redes, textil) ---------- */
    const slideTl = new WeakMap();
    function buildSlide(slide, fast) {
      slideTl.get(slide)?.kill();
      const orb = slide.querySelector('.pf-orb'), top = slide.querySelector('.pf-title-top'), bot = slide.querySelector('.pf-title-bottom');
      const meta = q('.pf-kicker, .pf-description, .pf-side, .pf-index', slide);
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(orb, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(50% at 50% 50%)', duration: fast ? .7 : 1.15, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
        .fromTo(top, { xPercent: -25, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .9 }, .15)
        .fromTo(bot, { xPercent: 25, opacity: 0 }, { xPercent: 0, opacity: 1, duration: .9 }, .25)
        .fromTo(meta, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, clearProps: 'transform,opacity' }, .4);
      slideTl.set(slide, tl);
      return tl;
    }
    q('[data-showcase]').forEach(sec => {
      const first = sec.querySelector('.pf-slide:not([hidden])'), arrows = q('.pf-arrow', sec);
      if (first) {
        const tl = buildSlide(first, false); // já deixa o estado inicial escondido
        gsap.set(arrows, { opacity: 0 });
        ScrollTrigger.create({ trigger: sec, start: 'top 70%', once: true, onEnter: () => {
          tl.play(); gsap.to(arrows, { opacity: 1, delay: .8, duration: .6, clearProps: 'opacity' });
        } });
      }
      // deriva horizontal dos títulos conforme a rolagem
      const amp = small() ? 18 : 50;
      const st = { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: .8 };
      gsap.fromTo(q('.pf-title-top', sec), { x: -amp }, { x: amp, ease: 'none', scrollTrigger: st });
      gsap.fromTo(q('.pf-title-bottom', sec), { x: amp }, { x: -amp, ease: 'none', scrollTrigger: { ...st } });
    });
    document.addEventListener('showcase:change', e => buildSlide(e.detail.slide, true).play());
    document.addEventListener('gallery:open', () =>
      gsap.fromTo('#pf-dialog', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .4, clearProps: 'transform,opacity' }));

    /* ---------- QUIÉNES SOMOS (foto 100vh) ---------- */
    const ap = document.querySelector('.about-photo');
    if (ap) {
      gsap.fromTo(ap.querySelector('img'), { scale: 1.22, yPercent: -6 }, { scale: 1.06, yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: .6 } });
      gsap.from(q('figcaption span', ap), { y: 70, opacity: 0, duration: 1, stagger: .15, clearProps: 'transform',
        scrollTrigger: { trigger: '.about', start: 'top 45%', once: true } });
    }

    /* ---------- CONTACTO Y RODAPÉ ---------- */
    const ct = document.querySelector('.contact-section');
    if (ct) {
      gsap.timeline({ scrollTrigger: { trigger: ct, start: 'top 75%', once: true } })
        .from(q('.contact-intro p', ct), { y: 30, opacity: 0, stagger: .12, clearProps: 'transform' }, 0)
        .from(ct.querySelector('.big-contact h2'), { y: 80, opacity: 0, duration: 1.1, clearProps: 'transform' }, .15)
        .from(q('.contact-bottom > *', ct), { y: 30, opacity: 0, stagger: .12, clearProps: 'transform' }, .5);
    }
    const ft = document.querySelector('footer');
    if (ft) {
      gsap.timeline({ scrollTrigger: { trigger: ft, start: 'top 80%', once: true } })
        .from(q('.footer-form input, .footer-form textarea, .ff-actions', ft), { y: 36, opacity: 0, stagger: .1, duration: .8, clearProps: 'transform' }, 0)
        .from(q(':scope > .footer-brand, :scope > span, :scope > .socials, :scope > small', ft), { y: 20, opacity: 0, stagger: .08, duration: .7, clearProps: 'transform' }, .45);
    }

    addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    console.error('[motion]', err);
  } finally {
    show();
  }
})();
