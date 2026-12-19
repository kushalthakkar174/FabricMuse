/* Home: hero colour carousel, statement, new-in grid, outfit builder, category index, cloth strips. */
(function () {
  const { $, $$, all, byId, money, card, still, icon, toast } = window.FM;
  const onColour = (p) => (p.on === 'paper' ? '#ECEDEA' : '#131512');
  const EASE = 'cubic-bezier(.2,.8,.2,1)';

  // ---------- Hero ----------
  const slides = [['rust-bomber', 'Rust'], ['denim-trucker', 'Indigo'], ['red-check', 'Check'], ['olive-chore', 'Olive'], ['sky-linen', 'Linen']].map(([id, w]) => ({ ...byId(id), word: w }));
  const hero = $('#hero');
  const wordEl = $('#heroWord');
  const stage = $('#heroStage');
  let at = -1, timer, playing = !still;

  // Full photos load one ahead (or when a thumbnail is pointed at), never all five at once
  const warm = (i) => { new Image().src = slides[(i + slides.length) % slides.length].img; };
  const loaded = new Promise((ok) => (document.readyState === 'complete' ? ok() : addEventListener('load', ok, { once: true })));
  $('#heroThumbs').innerHTML = slides.map((s, i) => `<button class="thumb" data-i="${i}" aria-label="Show ${s.title}"><img src="${s.img.replace('products/', 'products/thumbs/')}" alt=""></button>`).join('');

  function fitWord() {
    // Measure the drawn width, then scale so the whole word always fits the screen
    wordEl.style.fontSize = '100px';
    const sp = $$('span', wordEl);
    const w = sp.length ? sp[sp.length - 1].offsetLeft + sp[sp.length - 1].offsetWidth - sp[0].offsetLeft + 12 : 1;
    const width = document.documentElement.clientWidth;
    wordEl.style.fontSize = Math.min((width * 0.92 / w) * 100, innerHeight * 0.74) + 'px';
  }
  function go(n, dir = 1) {
    n = (n + slides.length) % slides.length;
    if (n === at) return;
    const s = slides[n];
    const first = at < 0;
    at = n;
    hero.style.setProperty('--tone', s.tone);
    hero.style.setProperty('--on', onColour(s));
    $('#head').style.setProperty('--head', onColour(s));

    wordEl.innerHTML = [...s.word].map((c) => `<span>${c}</span>`).join('');
    fitWord();
    const old = $$('img', stage);
    const im = new Image();
    im.src = s.img; im.alt = s.title;
    stage.append(im);
    if (still) old.forEach((o) => o.remove());
    else {
      $$('span', wordEl).forEach((x, i) => x.animate([{ transform: `translateY(${dir * 60}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 900, delay: i * 45, easing: EASE, fill: 'backwards' }));
      old.forEach((o) => { o.animate([{ transform: getComputedStyle(o).transform, opacity: 1 }, { transform: `translateY(${-dir * 55}%) rotate(${-dir * 9}deg) scale(.85)`, opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).onfinish = () => o.remove(); });
      im.animate([{ transform: `translateY(${dir * 45}%) rotate(${dir * 8}deg) scale(.9)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: first ? 100 : 180, easing: EASE, fill: 'backwards' });
    }
    stage.href = $('#heroView').href = `product.html?id=${s.id}`;
    $('#heroName').textContent = s.title;
    $('#heroPrice').textContent = money(s.price);
    $$('.thumb').forEach((t, i) => t.setAttribute('aria-current', i === n));
    if (playing) loaded.then(() => warm(n + 1));
    queue();
  }
  function queue() {
    clearTimeout(timer);
    hero.classList.toggle('playing', playing);
    if (playing) timer = setTimeout(() => (document.hidden || $('dialog[open]') || scrollY > innerHeight * 0.6 ? queue() : go(at + 1)), 5500);
  }
  function setPlaying(v) {
    playing = v;
    const b = $('#heroPlay');
    b.innerHTML = icon(v ? 'pause' : 'play');
    b.setAttribute('aria-label', v ? 'Pause slideshow' : 'Play slideshow');
    queue();
  }
  $('#heroThumbs').addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { const i = +b.dataset.i; setPlaying(false); go(i, i > at ? 1 : -1); } });
  ['pointerover', 'focusin'].forEach((ev) => $('#heroThumbs').addEventListener(ev, (e) => { const b = e.target.closest('[data-i]'); if (b) warm(+b.dataset.i); }));
  $('#heroPlay').addEventListener('click', () => setPlaying(!playing));

  // Swipe on touch, gentle tilt with a mouse
  let x0 = null, moved = false;
  hero.addEventListener('pointerdown', (e) => { x0 = e.clientX; moved = false; });
  hero.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const d = e.clientX - x0; x0 = null;
    if (Math.abs(d) > 50) { moved = true; setPlaying(false); go(at + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }
  });
  hero.addEventListener('pointercancel', () => { x0 = null; });
  hero.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } });
  if (!still && matchMedia('(hover:hover)').matches) {
    stage.style.transition = 'transform .9s ' + EASE;
    hero.addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      stage.style.transform = `perspective(1100px) rotateY(${x * 14}deg) rotateX(${-y * 8}deg) translate3d(${x * 24}px,${y * 14}px,0)`;
    });
  }
  addEventListener('resize', fitWord);
  document.fonts?.load('900 1em "Cabinet Grotesk"').then(fitWord);
  go(0);
  setPlaying(playing);

  // ---------- Statement ----------
  const say = $('#say');
  say.innerHTML = say.textContent.trim().split(/\s+/).map((w) => `<span>${w}</span>`).join(' ');
  const words = $$('span', say);
  const paint = () => {
    const r = say.getBoundingClientRect();
    const k = (innerHeight * 0.88 - r.top) / (innerHeight * 0.3 + r.height);
    words.forEach((w, i) => w.classList.toggle('on', i / words.length < k));
  };
  addEventListener('scroll', paint, { passive: true });
  paint();

  // ---------- Grid ----------
  $('#newIn').innerHTML = ['white-tee', 'green-cardigan', 'midnight-blazer', 'marigold-cap', 'ecru-linen', 'black-jeans', 'navy-knit', 'tan-brogues'].map((id, i) => card(byId(id), i)).join('');

  // ---------- Outfit builder ----------
  const is = (...c) => all.filter((p) => c.includes(p.category));
  const rows = [
    { key: 'Head', list: is('Accessories').filter((p) => p.id !== 'canvas-tote'), h: '15%', i: 0 },
    { key: 'Top', list: is('Outerwear', 'Tailoring', 'Knitwear', 'Shirts', 'Tees'), h: '40%', i: 1 },
    { key: 'Legs', list: is('Bottoms'), h: '31%', i: 0 },
    { key: 'Feet', list: is('Footwear'), h: '14%', i: 0 }
  ];
  $('#fitStage').innerHTML = rows.map((r, n) => `<div class="fit-row" style="height:${r.h}" role="group" aria-label="${r.key}">
    <button class="icobtn" data-fit="${n},-1" aria-label="Previous ${r.key.toLowerCase()} piece">${icon('left')}</button>
    <div class="h-full min-h-0 py-1"><img class="h-full w-full" alt="" loading="lazy"></div>
    <button class="icobtn" data-fit="${n},1" aria-label="Next ${r.key.toLowerCase()} piece">${icon('right')}</button></div>`).join('');
  const picked = () => rows.map((r) => r.list[r.i]);
  function drawFit(n, d = 1) {
    const p = picked();
    $$('#fitStage img').forEach((im, i) => {
      if (n !== undefined && n !== i) return;
      im.src = p[i].img; im.alt = p[i].title;
      if (!still) im.animate([{ transform: `translateX(${d * 40}%) rotate(${d * 5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 650, easing: EASE });
    });
    const fit = $('#fit');
    fit.style.setProperty('--tone', p[1].tone);
    fit.style.setProperty('--on', onColour(p[1]));
    $('#fitList').innerHTML = p.map((x) => `<li class="flex justify-between gap-4 py-3 border-b border-current/20"><a class="lnk" href="product.html?id=${x.id}">${x.title}</a><span>${money(x.price)}</span></li>`).join('');
    $('#fitTotal').textContent = money(p.reduce((s, x) => s + x.price, 0));
  }
  $('#fit').addEventListener('click', (e) => {
    const b = e.target.closest('[data-fit]');
    if (b) { const [n, d] = b.dataset.fit.split(',').map(Number); const r = rows[n]; r.i = (r.i + d + r.list.length) % r.list.length; drawFit(n, d); }
    if (e.target.closest('#fitShuffle')) { rows.forEach((r) => { r.i = (r.i + 1 + Math.floor(Math.random() * (r.list.length - 1))) % r.list.length; }); drawFit(); }
    if (e.target.closest('#fitAdd')) {
      // Middle size by default; it can be changed on each product page
      picked().forEach((p) => window.FM_CART.add(p.id, p.sizes[Math.floor((p.sizes.length - 1) / 2)], true));
      window.FM_CART.open();
      toast('Added in a middle size. Check sizes before you order.');
    }
  });
  drawFit();

  // ---------- Categories ----------
  const cats = [['Outerwear', 'olive-chore'], ['Shirts', 'ink-linen'], ['Tees', 'sage-tee'], ['Knitwear', 'cream-knit'], ['Bottoms', 'sand-trousers'], ['Footwear', 'brown-boots'], ['Accessories', 'canvas-tote']];
  $('#cats').innerHTML = cats.map(([c, id]) => `<a class="cat" href="products.html?cat=${c.toLowerCase()}"><span class="h-lg">${c}</span><img src="${byId(id).img}" alt="" loading="lazy"></a>`).join('');

  // ---------- Cloth ----------
  const strips = $$('.cloth');
  const pick = (s) => strips.forEach((x) => x.setAttribute('aria-expanded', x === s));
  strips.forEach((s) => {
    s.addEventListener('click', () => pick(s));
    s.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(s); });
    s.addEventListener('focus', () => pick(s));
  });
})();
