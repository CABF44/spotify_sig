 // ── Lucide icons init ──
    lucide.createIcons();

    // ── CURSOR ──
    const cur = document.getElementById('cur');
    const ring = document.getElementById('cur-ring');
    document.addEventListener('mousemove', e => {
      cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px';
      setTimeout(() => { ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }, 55);
    });
    document.querySelectorAll('a,button,.pillar,.ocard,.acard,.commit,.region').forEach(el => {
      el.addEventListener('mouseenter', () => { cur.style.width='18px';cur.style.height='18px';ring.style.width='52px';ring.style.height='52px'; });
      el.addEventListener('mouseleave', () => { cur.style.width='10px';cur.style.height='10px';ring.style.width='34px';ring.style.height='34px'; });
    });

    // ── PARTICLES ──
    const pCont = document.getElementById('particles');
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        left:${Math.random()*100}%;
        bottom:${Math.random()*20}%;
        animation-duration:${6 + Math.random()*10}s;
        animation-delay:${Math.random()*8}s;
        width:${1 + Math.random()*2}px;
        height:${1 + Math.random()*2}px;
        opacity:0;
      `;
      pCont.appendChild(p);
    }

    // ── NAV SCROLL ──
    window.addEventListener('scroll', () => {
      document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 20);
    });

    // ── GSAP ENTRANCE ──
    gsap.registerPlugin(ScrollTrigger);
    gsap.set(['#navLinks','#navActs'], { opacity:0, y:-12 });
    gsap.set('#phPill',  { opacity:0, y:30 });
    gsap.set('#phTitle', { opacity:0, y:50 });
    gsap.set('#phSub',   { opacity:0, y:30 });
    gsap.set('#tabWrap', { opacity:0, y:20 });

    const tl = gsap.timeline({ defaults:{ ease:'power4.out' } });
    tl.to('#navLinks',  { opacity:1, y:0, duration:.7 }, 0.15)
      .to('#navActs',   { opacity:1, y:0, duration:.7 }, 0.3)
      .to('#phPill',    { opacity:1, y:0, duration:.8 }, 0.4)
      .to('#phTitle',   { opacity:1, y:0, duration:1 },  0.6)
      .to('#phSub',     { opacity:1, y:0, duration:.8 }, 0.85)
      .to('#tabWrap',   { opacity:1, y:0, duration:.6 }, 1.05);

    // ── TABS ──
    function go(tab) {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
      document.querySelector(`[data-tab="${tab}"]`).classList.add('on');
      document.getElementById(`panel-${tab}`).classList.add('on');
      const el = document.querySelector('.tab-wrap');
      window.scrollTo({ top: el.offsetTop - 10, behavior:'smooth' });
      lucide.createIcons();
      setTimeout(() => runAnims(tab), 80);
    }

    function runAnims(tab) {
      if (tab === 'pol') {
        gsap.to('#pol-hero', { opacity:1, y:0, duration:.8, ease:'power3.out' });
        ['#pil1','#pil2','#pil3','#pil4'].forEach((id,i) => {
          gsap.to(id, { opacity:1, y:0, duration:.65, delay:.1+i*.1, ease:'power3.out' });
        });
        gsap.to('#pol-commits', { opacity:1, y:0, duration:.7, delay:.5, ease:'power3.out' });
      }
      if (tab === 'alc') {
        gsap.to('#alc-regions', { opacity:1, y:0, duration:.8, ease:'power3.out' });
        ['#as0','#as1','#as2','#as3'].forEach((id,i) => {
          gsap.to(id, { opacity:1, y:0, duration:.6, delay:.1+i*.1, ease:'power3.out' });
        });
        ['#ac0','#ac1','#ac2','#ac3','#ac4','#ac5'].forEach((id,i) => {
          gsap.to(id, { opacity:1, y:0, duration:.6, delay:.3+i*.08, ease:'power3.out' });
        });
        // Counter animation
        const counters = [
          { id:'sn0', target:600, suffix:'M+' },
          { id:'sn1', target:240, suffix:'M+' },
          { id:'sn2', target:100, suffix:'M+' },
          { id:'sn3', target:180, suffix:'+' },
        ];
        setTimeout(() => {
          counters.forEach(({ id, target, suffix }) => {
            const el = document.getElementById(id);
            let start = null;
            const dur = 1800;
            const tick = ts => {
              if (!start) start = ts;
              const p = Math.min((ts - start) / dur, 1);
              const ease = 1 - Math.pow(1-p, 4);
              el.innerHTML = Math.floor(ease * target) + `<span>${suffix}</span>`;
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
        }, 300);
      }
      if (tab === 'obj') {
        ['#vm0','#vm1'].forEach((id,i) => {
          gsap.to(id, { opacity:1, y:0, duration:.7, delay:i*.15, ease:'power3.out' });
        });
        ['#oc0','#oc1','#oc2','#oc3','#oc4','#oc5'].forEach((id,i) => {
          gsap.to(id, { opacity:1, y:0, duration:.65, delay:.1+i*.09, ease:'power3.out' });
        });
        gsap.to('#kpi-wrap', { opacity:1, y:0, duration:.7, delay:.5, ease:'power3.out' });
        // KPI bars
        setTimeout(() => {
          document.querySelectorAll('.kpi-bar').forEach(bar => {
            bar.style.width = bar.dataset.w + '%';
          });
        }, 700);
      }
    }

    // Init first tab
    setTimeout(() => runAnims('pol'), 600);