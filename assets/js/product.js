/* Product page: product.html?id=rust-bomber */
(function () {
  const { $, $$, all, byId, money, card, esc } = window.FM;
  const p = byId(new URLSearchParams(location.search).get('id'));
  if (!p) { $('#product').hidden = true; $('#missing').hidden = false; return; }

  document.title = `${p.title} | FabricMuse`;
  const stage = $('#pStage');
  stage.style.background = p.tone;
  $('#pImg').src = p.img;
  $('#pImg').alt = `${p.title}, ${p.colour}`;
  $('#pCat').textContent = p.category;
  $('#pCat').href = `products.html?cat=${p.category.toLowerCase()}`;
  $('#pName').textContent = p.title;
  $('#pPrice').innerHTML = `${p.was ? `<s class="soft font-normal mr-3">${money(p.was)}</s>` : ''}${money(p.price)}`;
  $('#pBlurb').textContent = p.blurb;
  $('#pCloth').textContent = p.cloth;

  const one = p.sizes.length === 1;
  let size = one ? p.sizes[0] : '';
  $('#pSizes').innerHTML = p.sizes.map((s) => `<button class="chip" data-s="${esc(s)}" aria-pressed="${one}">${esc(s)}</button>`).join('');
  $('#pGuide').hidden = one;
  $('#pSizes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]');
    if (!b) return;
    size = b.dataset.s;
    $$('[data-s]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    $('#pErr').textContent = '';
  });
  $('#pAdd').addEventListener('click', () => {
    if (!size) { $('#pErr').textContent = 'Pick a size first.'; $('#pSizes button').focus(); return; }
    window.FM_CART.add(p.id, size);
  });

  // Hover to zoom into the cloth
  if (matchMedia('(hover:hover)').matches) {
    const im = $('#pImg');
    im.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)';
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      im.style.transform = 'scale(1.7)';
    });
    stage.addEventListener('pointerleave', () => { im.style.transform = ''; });
  }

  // Goes with: other categories, same styles first
  const pool = all.filter((x) => x.category !== p.category && (p.gender === 'unisex' || x.gender === 'unisex' || x.gender === p.gender));
  const score = (x) => x.styles.filter((s) => p.styles.includes(s)).length * 50 + x.popular;
  const seen = new Set();
  $('#pWith').innerHTML = pool.sort((a, b) => score(b) - score(a)).filter((x) => !seen.has(x.category) && seen.add(x.category)).slice(0, 4).map(card).join('');
})();
