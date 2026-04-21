// ── Custom Cursor ──
    const cursor = document.getElementById('cursor');
    const ring = document.getElementById('cursorRing');
    document.addEventListener('mousemove', e => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      setTimeout(() => {
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
      }, 60);
    });
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        ring.style.width = '56px';
        ring.style.height = '56px';
        ring.style.opacity = '0.4';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
        ring.style.width = '36px';
        ring.style.height = '36px';
        ring.style.opacity = '1';
      });
    });

    // ── Navbar scroll ──
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
    });

    // ── GSAP Animations ──
    gsap.registerPlugin(ScrollTrigger);

    // Set initial states
    gsap.set(['#navLogo','#navLinks','#navActions'], { opacity: 0, y: -14 });
    gsap.set('#heroEyebrow', { opacity: 0, y: 20 });
    gsap.set('#heroDesc', { opacity: 0, y: 30 });
    gsap.set('#heroCta', { opacity: 0, y: 30 });
    gsap.set('#heroStats', { opacity: 0, y: 20 });
    gsap.set('#heroVisual', { opacity: 0, x: 60 });
    gsap.set('.line-inner', { y: '100%' });

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to('#navLogo',     { opacity: 1, y: 0, duration: 0.7 }, 0.2)
      .to('#navLinks',    { opacity: 1, y: 0, duration: 0.7 }, 0.35)
      .to('#navActions',  { opacity: 1, y: 0, duration: 0.7 }, 0.45)
      .to('#heroEyebrow', { opacity: 1, y: 0, duration: 0.6 }, 0.55)
      .to('.line-inner',  { y: '0%', duration: 1, stagger: 0.12 }, 0.7)
      .to('#heroDesc',    { opacity: 1, y: 0, duration: 0.7 }, 1.05)
      .to('#heroCta',     { opacity: 1, y: 0, duration: 0.7 }, 1.2)
      .to('#heroStats',   { opacity: 1, y: 0, duration: 0.7 }, 1.35)
      .to('#heroVisual',  { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, 0.75);

    // Counter animation
    function animateCounter(el, target, suffix) {
      let start = null;
      const duration = 1600;
      const step = ts => {
        if (!start) start = ts;
        const p = Math.min((ts - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.innerHTML = Math.floor(ease * target) + '<span>' + suffix + '</span>';
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    setTimeout(() => {
      animateCounter(document.getElementById('stat0'), 600, 'M+');
      animateCounter(document.getElementById('stat1'), 100, 'M+');
      animateCounter(document.getElementById('stat2'), 180, '+');
    }, 1600);