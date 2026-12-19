/* Shop page: filters, sorting and search. The URL always mirrors the filters, so any view can be shared.
   Params: q, cat, gender, colour, style, size, max, offer, sort */
(function () {
  const { $, $$, all, card, reveal, find, money, esc } = window.FM;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const uniq = (a) => [...new Set(a)];
  const SW = { rust: '#b5603f', indigo: '#2c3b5e', olive: '#7a7a45', red: '#b3202c', navy: '#1d2b48', blue: '#a9b6cf', ecru: '#e3d9c8', grey: '#8d8d8d', black: '#17181a', white: '#fafafa', green: '#3f7a62', sand: '#b3a08f', tan: '#b5651d', brown: '#4a2f24', yellow: '#f5b000' };
  const TOP = Math.max(...all.map((p) => p.price));
  const S = { q: '', cat: '', gender: '', colour: new Set(), style: new Set(), size: new Set(), max: TOP, offer: false, sort: 'featured' };

  function read() {
    const u = new URLSearchParams(location.search);
    const set = (k) => new Set((u.get(k) || '').toLowerCase().split(',').filter(Boolean));
    S.q = u.get('q') || '';
    S.cat = (u.get('cat') || '').toLowerCase();
    S.gender = ({ male: 'men', female: 'women' })[u.get('gender')] || u.get('gender') || '';
    S.colour = set('colour'); S.style = set('style');
    S.size = new Set((u.get('size') || '').split(',').filter(Boolean));
    S.max = Number(u.get('max')) || TOP;
    S.offer = ['1', 'true'].includes(u.get('offer'));
    S.sort = u.get('sort') || 'featured';
  }
  function write() {
    const u = new URLSearchParams();
    if (S.q) u.set('q', S.q);
    if (S.cat) u.set('cat', S.cat);
    if (S.gender) u.set('gender', S.gender);
    ['colour', 'style', 'size'].forEach((k) => { if (S[k].size) u.set(k, [...S[k]].join(',')); });
    if (S.max < TOP) u.set('max', S.max);
    if (S.offer) u.set('offer', '1');
    if (S.sort !== 'featured') u.set('sort', S.sort);
    const s = u.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }
  function result() {
    const r = (S.q ? find(S.q) : [...all]).filter((p) =>
      (!S.cat || p.category.toLowerCase() === S.cat) &&
      (!S.gender || p.gender === S.gender || p.gender === 'unisex') &&
      (!S.colour.size || S.colour.has(p.colour)) &&
      (!S.style.size || p.styles.some((x) => S.style.has(x))) &&
      (!S.size.size || p.sizes.some((x) => S.size.has(x))) &&
      p.price <= S.max && (!S.offer || p.was));
    const by = { price_low: (a, b) => a.price - b.price, price_high: (a, b) => b.price - a.price, az: (a, b) => a.title.localeCompare(b.title) };
    return r.sort(by[S.sort] || ((a, b) => b.popular - a.popular));
  }

  const chip = (k, v, label, on) => `<button class="chip" data-k="${k}" data-v="${esc(v)}" aria-pressed="${on}">${label}</button>`;
  function controls() {
    $('#cats').innerHTML = chip('cat', '', 'All', !S.cat) + uniq(all.map((p) => p.category)).map((c) => chip('cat', c.toLowerCase(), c, S.cat === c.toLowerCase())).join('');
    $('#fGender').innerHTML = [['', 'Everyone'], ['men', 'Men'], ['women', 'Women']].map(([v, l]) => chip('gender', v, l, S.gender === v)).join('');
    $('#fColour').innerHTML = uniq(all.map((p) => p.colour)).map((c) => chip('colour', c, `<span class="inline-block w-3.5 h-3.5 mr-2 align-[-2px] border border-black/20" style="background:${SW[c]}"></span>${cap(c)}`, S.colour.has(c))).join('');
    $('#fStyle').innerHTML = uniq(all.flatMap((p) => p.styles)).map((c) => chip('style', c, cap(c), S.style.has(c))).join('');
    $('#fSize').innerHTML = uniq(all.flatMap((p) => p.sizes)).filter((s) => s !== 'One size').map((c) => chip('size', c, c, S.size.has(c))).join('');
    $('#fOffer').setAttribute('aria-pressed', S.offer);
    $('#fMax').max = TOP; $('#fMax').value = S.max;
    $('#fMaxOut').textContent = 'Up to ' + money(S.max);
    $('#sort').value = S.sort; if (!$('#sort').value) $('#sort').value = S.sort = 'featured';
    const n = S.colour.size + S.style.size + S.size.size + (S.max < TOP) + S.offer + !!S.gender;
    $('#fCount').textContent = n ? ` (${n})` : '';
  }
  function draw() {
    const r = result();
    const who = { men: "Men's", women: "Women's" }[S.gender];
    const cat = S.cat && cap(S.cat);
    const title = S.q ? `"${S.q}"` : who ? `${who} ${(cat || 'clothing').toLowerCase()}` : cat || (S.offer ? 'Reduced' : 'Everything');
    $('#title').textContent = title;
    document.title = `${title} | FabricMuse`;
    $('#n').textContent = `${r.length} ${r.length === 1 ? 'piece' : 'pieces'}`;
    $('#show').textContent = r.length ? `Show ${r.length} ${r.length === 1 ? 'piece' : 'pieces'}` : 'No matches';
    $('#grid').innerHTML = r.map(card).join('');
    $('#none').hidden = !!r.length;
    reveal($('#grid'));
  }
  function update() { write(); controls(); draw(); }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (b) {
      const { k, v } = b.dataset;
      if (S[k] instanceof Set) { if (S[k].has(v)) S[k].delete(v); else S[k].add(v); } else S[k] = v;
      update();
      $$(`[data-k="${k}"]`).find((x) => x.dataset.v === v)?.focus({ preventScroll: true });
    }
    if (e.target.closest('#fOffer')) { S.offer = !S.offer; update(); }
    if (e.target.closest('[data-clear]')) { history.replaceState(null, '', location.pathname); read(); controls(); draw(); }
  });
  $('#fMax').addEventListener('input', (e) => { S.max = Number(e.target.value); update(); });
  $('#sort').addEventListener('change', (e) => { S.sort = e.target.value; update(); });
  read(); controls(); draw();
})();
