(() => {
  const P = window.PROFILE || {};
  // 프로필 채우기 (빈 값은 숨김)
  document.querySelectorAll('[data-p]').forEach(el => { const v = P[el.dataset.p]; if (v) el.textContent = v; });
  const facts = document.getElementById('facts');
  (P.facts || []).filter(([, v]) => v).forEach(([k, v]) => {
    const dt = document.createElement('dt'); dt.textContent = k;
    const dd = document.createElement('dd'); dd.textContent = v;
    facts.append(dt, dd);
  });
  const links = document.getElementById('links');
  const addLink = (href, label) => { const a = document.createElement('a'); a.className = 'btn ghost'; a.href = href; a.textContent = label; if (!href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; } links.prepend(a); };
  if (P.notion) addLink(P.notion, '노션');
  if (P.github) addLink(P.github, 'GitHub');
  if (P.email) addLink('mailto:' + P.email, P.email);

  // 모바일 메뉴
  const menu = document.getElementById('menu'), btn = document.querySelector('.menu-btn');
  btn.addEventListener('click', () => { const o = menu.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
  menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); } });

  // 진행 바 + 현재 섹션 표시
  const bar = document.querySelector('.progress span');
  const navLinks = [...menu.querySelectorAll('a')];
  const onScroll = () => {
    const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const secObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => secObs.observe(s));

  // HMI 탭
  const tabs = document.querySelectorAll('[data-tab]');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === t));
    document.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== t.dataset.tab);
  }));

  // 보이는 동안만 루프 클립 재생
  const vObs = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target; if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), { threshold: .35 });
  document.querySelectorAll('video[data-auto]').forEach(v => vObs.observe(v));

  // 하이라이트 영상 팝업
  const dlg = document.getElementById('player'), pv = dlg.querySelector('video');
  document.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => {
    pv.src = b.dataset.play; dlg.showModal(); pv.play().catch(() => {});
  }));
  const close = () => { pv.pause(); dlg.close(); };
  dlg.querySelector('.close').addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => pv.pause());

  // 스크롤 등장 효과 (?static 이면 끔: 전체 캡처용)
  if (location.search.includes('static')) { document.querySelectorAll('img[loading]').forEach(i => i.loading = 'eager'); return; }
  const rObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rObs.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.sec-head,.summary article,.phase,.blocks div,.timeline li,.fit article,.split>div').forEach(el => { el.classList.add('reveal'); rObs.observe(el); });
})();
