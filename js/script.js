(() => {
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
    const page = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a').forEach(a => (a.dataset.p === page || (a.dataset.p === 'services.html' && ['web-development.html', 'app-development.html', 'ui-ux-design.html', 'frontend-tools.html'].includes(page))) && a.classList.add('active'));
    const themeToggle = $('[data-theme-toggle]'), hero = $('.hero');
    const setTheme = theme => {
        const selected = theme === 'blue' ? 'blue' : 'violet';
        document.documentElement.dataset.theme = selected;
        if (themeToggle) {
            const isBlue = selected === 'blue';
            themeToggle.setAttribute('aria-pressed', String(isBlue));
            themeToggle.setAttribute('aria-label', `Switch to ${isBlue ? 'violet' : 'midnight blue'} theme`);
            themeToggle.title = `Switch to ${isBlue ? 'violet' : 'midnight blue'} theme`;
        }
    };
    let savedTheme = 'violet';
    try { savedTheme = localStorage.getItem('portfolio-theme') || 'violet' } catch (error) { console.warn('Could not read the saved theme preference.', error) }
    setTheme(savedTheme);
    if (themeToggle) themeToggle.addEventListener('click', () => {
        const selected = document.documentElement.dataset.theme === 'blue' ? 'violet' : 'blue';
        setTheme(selected);
        try { localStorage.setItem('portfolio-theme', selected) } catch (error) { console.warn('Could not save the theme preference.', error) }
    });
    /* preloader */
    const pre = $('.pre');
    if (pre) {
        let seen = false; try { seen = sessionStorage.getItem('pre') } catch (e) { }
        if (RM || seen) pre.classList.add('off'); else {
            pre.innerHTML = 'KASHAN'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
            requestAnimationFrame(() => requestAnimationFrame(() => pre.classList.add('go')));
            setTimeout(() => pre.classList.add('out'), 1200); setTimeout(() => pre.classList.add('off'), 2000);
            try { sessionStorage.setItem('pre', '1') } catch (e) { }
        }
    }
    /* menu */
    const bt = $('.burger'), menu = $('.nav-links');
    const tog = o => { menu.classList.toggle('open', o); bt.setAttribute('aria-expanded', o); document.body.classList.toggle('lock', o) };
    bt.onclick = () => tog(!menu.classList.contains('open'));
    $$('a', menu).forEach(a => a.addEventListener('click', () => tog(false)));
    addEventListener('keydown', e => e.key === 'Escape' && tog(false));
    menu.addEventListener('click', e => e.target === menu && tog(false));
    /* scroll: nav hide, progress, timeline */
    const nav = $('.nav'), bar = $('.bar'), tls = $$('.tl'); let ly = 0, tick = false;
    const onScroll = () => {
        tick = false; const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
        nav.classList.toggle('hide', y > ly && y > 120 && !menu.classList.contains('open')); ly = y;
        tls.forEach(t => {
            const r = t.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .6 - r.top) / r.height));
            t.style.setProperty('--p', p); $$('.tli', t).forEach(i => { const n = i.querySelector('.node').getBoundingClientRect().top - r.top; i.classList.toggle('on', n <= p * r.height) })
        })
    };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll) } }, { passive: true }); onScroll();
    /* reveal + counters */
    const count = el => {
        const to = +el.dataset.count; if (RM) { el.textContent = to; return } const t0 = performance.now();
        const f = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); k < 1 && requestAnimationFrame(f) }; requestAnimationFrame(f)
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); $$('[data-count]', e.target).forEach(count); io.unobserve(e.target) } }), { threshold: .15 });
    $$('[data-reveal]').forEach((el, i) => { el.style.setProperty('--d', (i % 4) * 90); io.observe(el) });
    /* rotating role */
    const rot = $('.rot');
    if (rot) {
        const L = ['Full Stack Developer', 'UI/UX Designer', 'HTML CSS Expert', 'Node.js Developer']; let i = 0, cur;
        const mk = t => { const s = document.createElement('span'); s.textContent = t; rot.appendChild(s); return s };
        const fit = s => rot.style.width = s.offsetWidth + 'px';
        cur = mk(L[0]); fit(cur); addEventListener('load', () => fit(cur));
        setInterval(() => { i = (i + 1) % L.length; const o = cur; if (!RM) o.className = 'out'; cur = mk(L[i]); if (!RM) cur.className = 'in'; fit(cur); setTimeout(() => o.remove(), RM ? 0 : 560) }, 2000)
    }
    /* doors */
    $$('.door').forEach(d => {
        const b = $('.door-leaf', d), r = $('.door-room', d); r.inert = true; $$('*', r).forEach((e, k) => e.style.setProperty('--k', k));
        b.onclick = () => {
            if (b.dataset.opening === 'true') return;
            b.dataset.opening = 'true';
            d.classList.add('is-open');
            b.setAttribute('aria-expanded', 'true');
            r.inert = false;
            setTimeout(() => { location.href = b.dataset.href }, RM ? 0 : 850)
        }
    });
    /* tilt + glare */
    if (FINE && !RM) $$('[data-tilt]').forEach(el => {
        let raf;
        el.addEventListener('mousemove', e => {
            cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
                const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
                el.style.setProperty('--ry', (x - .5) * 20 + 'deg'); el.style.setProperty('--rx', (.5 - y) * 20 + 'deg'); el.style.setProperty('--gx', x * 100 + '%'); el.style.setProperty('--gy', y * 100 + '%'); el.style.setProperty('--go', 1)
            })
        });
        el.addEventListener('mouseleave', () => { cancelAnimationFrame(raf);['--rx', '--ry'].forEach(p => el.style.setProperty(p, '0deg')); el.style.setProperty('--go', 0) })
    });
    /* hero parallax */
    if (hero && FINE && !RM) hero.addEventListener('mousemove', e => { const r = hero.getBoundingClientRect(); hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3)); hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3)) });
    /* magnetic */
    if (FINE && !RM) $$('[data-mag]').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${Math.max(-12, Math.min(12, (e.clientX - r.left - r.width / 2) * .25))}px,${Math.max(-12, Math.min(12, (e.clientY - r.top - r.height / 2) * .25))}px)` }); b.addEventListener('mouseleave', () => b.style.transform = '') });
    /* cursor */
    if (FINE) {
        const d = document.createElement('div'), r = document.createElement('div'); d.className = 'cd'; r.className = 'cr'; document.body.append(d, r); document.body.classList.add('custom-cursor');
        let mx = 0, my = 0, rx = 0, ry = 0; addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; d.style.transform = `translate(${mx - 4}px,${my - 4}px)` });
        const loop = () => { rx += (mx - rx) * .15; ry += (my - ry) * .15; r.style.transform = `translate(${rx - 18}px,${ry - 18}px)`; requestAnimationFrame(loop) }; loop();
        document.addEventListener('mouseover', e => r.classList.toggle('big', !!e.target.closest('a,button,label,.door-leaf')))
    }
    /* whatsapp label */
    const wa = $('.wa'); wa.classList.add('show'); setTimeout(() => wa.classList.remove('show'), 3500);
    /* contact form */
    const f = $('#cf');
    if (f) {
        let busy = false; const ok = $('.ok', f);
        const rules = { name: v => v.trim() ? '' : 'Please enter your name.', email: v => /^\S+@\S+\.\S+$/.test(v) ? '' : 'Enter a valid email address.', phone: v => v.trim() ? '' : 'Please enter your phone number.', service: v => v ? '' : 'Please choose a service.', message: v => v.trim().length >= 10 ? '' : 'Message must be at least 10 characters.' };
        f.addEventListener('submit', async e => {
            e.preventDefault(); if (busy) return; let bad = false;
            Object.keys(rules).forEach(k => { const i = f.elements[k], m = rules[k](i.value); i.nextElementSibling.textContent = m; i.setAttribute('aria-invalid', !!m); if (m) bad = true });
            if (bad) { f.querySelector('[aria-invalid=true]').focus(); return }
            busy = true;
            const data = Object.fromEntries(new FormData(f).entries());
            try {
                const response = await fetch(f.action, {
                    method: 'POST',
                    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();
                if (!response.ok || result.success !== 'true' && result.success !== true) {
                    throw new Error(result.message || `Email service returned ${response.status}.`);
                }
                ok.textContent = 'Thanks — your message was sent. I will reply soon.';
                f.reset();
            } catch (error) {
                console.error('Contact form email failed:', error);
                ok.textContent = 'Could not send right now. Please use the direct email link below.';
            } finally {
                busy = false;
            }
        })
    }

    /* confetti + fun */
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10003'; document.body.appendChild(cv);
    const cx = cv.getContext('2d'); let P = [], run = false;
    const size = () => { cv.width = innerWidth; cv.height = innerHeight }; size(); addEventListener('resize', size);
    const COL = ['#a78bfa', '#c4b5fd', '#7656c9', '#e9ddff', '#f4f1ea', '#8b72c7'];
    const draw = () => { cx.clearRect(0, 0, cv.width, cv.height); P = P.filter(p => p.l > 0); P.forEach(p => { p.vy += .25; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.l--; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.l / 30); cx.fillStyle = p.c; cx.fillRect(-4, -2, 8, 4); cx.restore() }); if (P.length) requestAnimationFrame(draw); else { run = false; cx.clearRect(0, 0, cv.width, cv.height) } };
    const burst = (x, y) => { if (RM) return; for (let i = 0; i < 70; i++) { const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 8; P.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5, r: 0, vr: Math.random() - .5, l: 70 + Math.random() * 40, c: COL[i % COL.length] }) } if (!run) { run = true; requestAnimationFrame(draw) } };
    document.addEventListener('click', e => {
        const b = e.target.closest('.door-leaf'); if (b && b.getAttribute('aria-expanded') === 'true') { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2) }
        if (e.target.closest('.logo,.sticker')) burst(e.clientX, e.clientY)
    });
    if (f) f.addEventListener('submit', () => { if ($('.ok', f).textContent) burst(innerWidth / 2, innerHeight / 2) });
    const cr = $('.cr'); if (cr) document.addEventListener('mouseover', e => { const t = e.target.closest('.door-leaf,[data-tilt],.btn'); cr.textContent = t ? (t.matches('.door-leaf') ? 'OPEN' : t.matches('[data-tilt]') ? '✦' : 'GO') : '' });
})();
