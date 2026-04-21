// Animate process map on scroll
    (function() {
      const layers = document.querySelectorAll('.proc-layer');
      const flowArrows = document.querySelectorAll('.proc-flow-arrow');
      const bidirRows = document.querySelectorAll('.proc-bidir-row');
      const partnersRow = document.querySelector('.proc-partners-row');

      const allEls = [...flowArrows, ...bidirRows];

      gsap.registerPlugin(ScrollTrigger);

      layers.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          delay: i * 0.5,
          scrollTrigger: { trigger: '#procesos', start: 'top 75%', once: true }
        });
      });

      allEls.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1, duration: 0.5, delay: 0.3 + i * 0.1,
          scrollTrigger: { trigger: '#procesos', start: 'top 75%', once: true }
        });
      });

      if (partnersRow) {
        gsap.to(partnersRow, {
          opacity: 1, y: 0, duration: 0.6, delay: 0.7,
          scrollTrigger: { trigger: '#procesos', start: 'top 75%', once: true }
        });
      }
    })();