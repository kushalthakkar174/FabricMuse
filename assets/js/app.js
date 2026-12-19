/* Global behaviour for every page: theme, dialogs, search, bag, account state, smooth scroll. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { icon, footer } = window.FM_UI;
  const all = window.FM_PRODUCTS || [];
  const byId = (id) => all.find((p) => p.id === id);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Storage can be blocked (private mode), so every access is guarded
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { this.raw(k, JSON.stringify(v)); },
    raw(k, v) { try { localStorage.setItem(k, v); } catch {} },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = (n) => '\u20B9' + Number(n || 0).toLocaleString('en-IN');

  // Hidden until the page script has filled the page, so it never shows early and jumps down
  document.body.insertAdjacentHTML('beforeend', footer);
  const foot = document.body.lastElementChild;
  foot.hidden = true;

  // Smooth scroll
  const lenis = !still && window.Lenis ? new window.Lenis({ autoRaf: true, lerp: 0.11, anchors: { offset: -80 } }) : null;

  // Header: hides going down, returns going up, clear over the hero
  const head = $('#head');
  const hero = $('.hero');
  let last = 0;
  function onScroll() {
    const y = scrollY;
    head.classList.toggle('over', !!hero && y < hero.offsetHeight - 80);
    if (Math.abs(y - last) > 6) { head.classList.toggle('up', y > last && y > 200); last = y; }
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Theme
  $$('[data-theme],[data-theme-text]').forEach((b) => b.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    store.raw('theme', dark ? 'dark' : 'light');
    $('[data-theme]').innerHTML = icon(dark ? 'sun' : 'moon');
  }));

  // Dialogs
  function open(id) {
    const d = document.getElementById(id);
    if (!d || d.open) return;
    $$('dialog[open]').forEach((x) => x.close());
    d.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
  }
  document.addEventListener('close', () => {
    if (!$('dialog[open]')) { lenis?.start(); document.documentElement.style.overflow = ''; }
  }, true);
  document.addEventListener('click', (e) => {
    const d = e.target.closest('dialog');
    if (d && (e.target === d || e.target.closest('[data-close]'))) d.close();
    const b = e.target.closest('[data-open]');
    if (!b) return;
    if (b.dataset.open === 'bag') renderBag();
    if (b.dataset.open === 'search') renderSearch();
    open(b.dataset.open);
  });

  let tt;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 3600);
  }

  // Product card, shared by home, shop and product pages
  const sexes = { men: 'Men', women: 'Women', unisex: 'Unisex' };
  function card(p, i = 0) {
    return `<article class="card" data-r style="--tone:${p.tone};--i:${i % 4}">
      <div class="relative overflow-hidden">
        <a class="tile" href="product.html?id=${p.id}" data-go aria-label="${esc(p.title)}"><img src="${p.img}" alt="" loading="lazy" decoding="async"></a>
        ${p.was ? `<span class="off">${Math.round((1 - p.price / p.was) * 100)}% off</span>` : ''}
        <div class="quick" role="group" aria-label="Add ${esc(p.title)} to bag">${p.sizes.map((s) => `<button data-add="${p.id}" data-size="${s}" aria-label="Add size ${s}">${s === 'One size' ? 'Add to bag' : s.replace('UK ', '')}</button>`).join('')}</div>
      </div>
      <div class="flex flex-wrap justify-between gap-x-4 pt-3">
        <h3 class="font-semibold leading-snug"><a href="product.html?id=${p.id}" data-go>${esc(p.title)}</a></h3>
        <p class="font-medium">${p.was ? `<s class="soft font-normal mr-2">${money(p.was)}</s>` : ''}${money(p.price)}</p>
      </div>
      <p class="soft text-sm">${sexes[p.gender]}</p>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    // The clicked garment morphs into the product page image where the browser supports it
    const go = e.target.closest('[data-go]');
    const im = go && ($('.tile img', go.closest('.card') || go) || $('img', go));
    if (im) {
      $$('img').forEach((x) => { if (x.style.viewTransitionName) x.style.viewTransitionName = ''; });
      im.style.viewTransitionName = 'garment';
    }
    const add = e.target.closest('[data-add]');
    if (add) window.FM_CART.add(add.dataset.add, add.dataset.size);
  });

  // Reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  const reveal = (r = document) => $$('[data-r]:not(.in)', r).forEach((x) => io.observe(x));

  // Search
  const sIn = $('#searchInput');
  function find(q) {
    const w = q.toLowerCase().split(/\s+/).filter(Boolean);
    return all.filter((p) => {
      const h = [p.title, p.category, p.colour, p.cloth, ...p.styles].join(' ').toLowerCase();
      return w.every((x) => h.includes(x));
    });
  }
  function renderSearch() {
    const q = sIn.value.trim();
    const r = (q ? find(q) : [...all].sort((a, b) => b.popular - a.popular)).slice(0, 6);
    $('#searchOut').innerHTML = r.length
      ? r.map((p) => `<a href="product.html?id=${p.id}" data-go class="card" style="--tone:${p.tone}"><span class="tile"><img src="${p.img}" alt=""></span><span class="block pt-2 font-medium leading-snug">${esc(p.title)}</span><span class="soft">${money(p.price)}</span></a>`).join('')
      : `<p class="col-span-full soft">Nothing matches "${esc(q)}". Try a colour or a cloth, like green or linen.</p>`;
  }
  sIn.addEventListener('input', renderSearch);
  $('#searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const q = sIn.value.trim();
    location.href = 'products.html' + (q ? '?q=' + encodeURIComponent(q) : '');
  });

  // Account (demo only: kept in this browser)
  const AUTH = window.FM_AUTH = {
    getUser: () => store.get('fm_user', null),
    isLoggedIn() { try { return !!localStorage.getItem('fm_token') && !!this.getUser(); } catch { return false; } },
    login(user) { store.set('fm_user', user); store.raw('fm_token', 'demo_' + Date.now().toString(36)); },
    logout() { store.del('fm_user'); store.del('fm_token'); },
    orders: () => store.get('fm_orders', []),
    saveOrders: (o) => store.set('fm_orders', o)
  };

  // Bag: stored as [{ id, size, qty }], prices always read from the catalogue
  const FREE = 999, SHIP = 79;
  const getCart = () => {
    const c = store.get('fm_bag', []);
    return Array.isArray(c) ? c.filter((x) => byId(x.id) && x.qty > 0) : [];
  };
  const subtotal = (c) => c.reduce((s, x) => s + byId(x.id).price * x.qty, 0);
  function setCart(c) { store.set('fm_bag', c); renderBag(); }

  window.FM_CART = {
    get: getCart,
    add(id, size, quiet) {
      const p = byId(id);
      if (!p) return;
      size = size || p.sizes[0];
      const c = getCart();
      const f = c.find((x) => x.id === id && x.size === size);
      if (f) f.qty++; else c.push({ id, size, qty: 1 });
      setCart(c);
      const n = $('#bagCount');
      n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop');
      if (!quiet) open('bag');
    },
    open() { renderBag(); open('bag'); }
  };

  function renderBag() {
    const c = getCart();
    const sub = subtotal(c);
    const ship = sub >= FREE ? 0 : SHIP;
    $('#bagCount').textContent = c.reduce((s, x) => s + x.qty, 0) || '';
    $('#bagItems').innerHTML = c.length ? c.map((x, i) => {
      const p = byId(x.id);
      return `<div class="flex gap-4 py-4 border-b rule">
        <a href="product.html?id=${p.id}" class="tile w-24 shrink-0" style="--tone:${p.tone};background:${p.tone}" aria-label="${esc(p.title)}"><img src="${p.img}" alt=""></a>
        <div class="flex-1 min-w-0 flex flex-col">
          <div class="flex justify-between gap-3"><p class="font-semibold leading-snug">${esc(p.title)}</p><p class="font-medium">${money(p.price * x.qty)}</p></div>
          <p class="soft text-sm">${esc(x.size)}</p>
          <div class="mt-auto flex items-center justify-between">
            <div class="flex items-center -ml-3"><button class="icobtn" data-q="${i},-1" aria-label="One fewer ${esc(p.title)}">&minus;</button><span>${x.qty}</span><button class="icobtn" data-q="${i},1" aria-label="One more ${esc(p.title)}">+</button></div>
            <button class="lnk text-sm" data-q="${i},-999" aria-label="Remove ${esc(p.title)}">Remove</button>
          </div>
        </div>
      </div>`;
    }).join('') : `<div class="py-10"><p class="h-md">Nothing in here yet.</p><p class="soft mt-2">Start with a tee. Everyone needs a tee.</p><a class="btn mt-6" href="products.html">Go to the shop</a></div>`;
    $('#bagFoot').hidden = !c.length;
    $('#bagFoot').innerHTML = `
      ${ship ? `<p class="mb-3">${money(FREE - sub)} more for free delivery.</p>` : ''}
      <div class="flex justify-between soft"><span>Delivery</span><span>${ship ? money(ship) : 'Free'}</span></div>
      <div class="flex justify-between font-semibold text-lg mt-1"><span>Total</span><span>${money(sub + ship)}</span></div>
      <button class="btn w-full mt-4" id="checkout">${AUTH.isLoggedIn() ? 'Place demo order' : 'Log in to check out'}</button>`;
  }
  $('#bag').addEventListener('click', (e) => {
    const q = e.target.closest('[data-q]');
    if (q) {
      const [i, d] = q.dataset.q.split(',').map(Number);
      const c = getCart();
      if (c[i]) { c[i].qty += d; setCart(c.filter((x) => x.qty > 0)); ($(`[data-q="${q.dataset.q}"]`) || $('#bag [data-close]')).focus(); }
      return;
    }
    if (!e.target.closest('#checkout')) return;
    if (!AUTH.isLoggedIn()) {
      location.href = 'auth.html?redirect=' + encodeURIComponent((location.pathname.split('/').pop() || 'index.html') + location.search);
      return;
    }
    const c = getCart();
    const sub = subtotal(c);
    const id = 'FM-' + (1000 + Math.floor(Math.random() * 9000));
    AUTH.saveOrders([{ id, date: Date.now(), items: c, total: sub + (sub >= FREE ? 0 : SHIP), status: 'Placed' }, ...AUTH.orders()]);
    setCart([]);
    $('#bag').close();
    dispatchEvent(new Event('fm:orders'));
    toast(`Demo order ${id} placed. See it in your account.`);
  });
  renderBag();

  const validEmail = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
  $('#newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const i = $('#newsEmail');
    const ok = validEmail(i.value);
    i.setAttribute('aria-invalid', !ok);
    $('#newsErr').textContent = ok ? '' : 'Enter an email like you@example.com.';
    if (ok) { i.value = ''; toast('Thanks. This is a demo, so no emails will be sent.'); }
  });

  window.FM = { $, $$, all, byId, esc, money, card, reveal, toast, open, find, still, store, icon, validEmail };
  // Page scripts render first, then everything marked data-r is observed
  addEventListener('DOMContentLoaded', () => { foot.hidden = false; reveal(); });
})();
