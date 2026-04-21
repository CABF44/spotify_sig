// ── PESTEL scroll reveal ──
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.pestel-card').forEach((card, i) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          once: true
        }
      });
    });

    // ── Section headers reveal ──
    gsap.utils.toArray('.section-header').forEach(el => {
      gsap.from(el, {
        opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true }
      });
    });

    // ── Stakeholder dots animate in ──
    const dots = document.querySelectorAll('.stake-dot');
    dots.forEach((dot, i) => {
      dot.style.background = dot.dataset.color;
      ScrollTrigger.create({
        trigger: '#stakeholders',
        start: 'top 70%',
        once: true,
        onEnter: () => {
          setTimeout(() => dot.classList.add('visible'), i * 120);
        }
      });
    });

    // ── Tooltip on hover ──
    const tooltip = document.getElementById('stakeTooltip');
    dots.forEach(dot => {
      dot.addEventListener('mouseenter', e => {
        tooltip.querySelector('.tooltip-name').textContent = dot.dataset.name;
        tooltip.querySelector('.tooltip-name').style.color = dot.dataset.color;
        tooltip.querySelector('.tooltip-scores').textContent =
          `Influencia: ${dot.dataset.inf}/10  ·  Impacto: ${dot.dataset.imp}/10`;
        tooltip.querySelector('.tooltip-desc').textContent = dot.dataset.desc;
        tooltip.classList.add('visible');
      });
      dot.addEventListener('mousemove', e => {
        tooltip.style.left = (e.clientX + 16) + 'px';
        tooltip.style.top  = (e.clientY - 10) + 'px';
      });
      dot.addEventListener('mouseleave', () => {
        tooltip.classList.remove('visible');
      });
    });

    // ── Cursor hover on dots ──
    dots.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px'; cursor.style.height = '20px';
        ring.style.width = '56px'; ring.style.height = '56px';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width = '12px'; cursor.style.height = '12px';
        ring.style.width = '36px'; ring.style.height = '36px';
      });
    });