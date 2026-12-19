/* Account page. Demo only: name and email stay in this browser, passwords are never stored. */
(function () {
  const { $, $$, byId, money, esc, validEmail, toast } = window.FM;
  const A = window.FM_AUTH;
  const url = new URLSearchParams(location.search);

  // Only ever redirect to a page of this site, never to a full URL or a script
  const want = url.get('redirect') || '';
  const next = /^[a-z0-9_-]+\.html([?#].*)?$/i.test(want) ? want : '';

  function tab(m) {
    $$('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tab === m));
    $('#loginForm').hidden = m !== 'login';
    $('#registerForm').hidden = m !== 'register';
  }
  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => tab(b.dataset.tab)));

  function validate(rules) {
    const bad = rules.filter(([id, ok, msg]) => {
      const i = $('#' + id); const good = ok(i.value);
      i.setAttribute('aria-invalid', !good);
      $(`#${id}Err`).textContent = good ? '' : msg;
      return !good;
    });
    if (bad.length) $('#' + bad[0][0]).focus();
    return !bad.length;
  }
  const email = (id) => [id, validEmail, 'Enter an email like you@example.com.'];
  const pass = (id) => [id, (v) => v.length >= 8, 'Use at least 8 characters.'];
  function enter(user) {
    A.login(user);
    if (next) location.href = next; else { draw(); scrollTo(0, 0); }
  }
  $('#loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate([email('loginEmail'), pass('loginPass')])) return;
    const m = $('#loginEmail').value.trim().toLowerCase();
    const n = m.split('@')[0].replace(/[._-]+/g, ' ');
    enter({ name: n.charAt(0).toUpperCase() + n.slice(1), email: m });
  });
  $('#registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate([['regName', (v) => v.trim().length > 1, 'Tell us your name.'], email('regEmail'), pass('regPass')])) return;
    enter({ name: $('#regName').value.trim(), email: $('#regEmail').value.trim().toLowerCase() });
  });
  $$('[data-show]').forEach((b) => b.addEventListener('click', () => {
    const i = $('#' + b.dataset.show);
    i.type = i.type === 'password' ? 'text' : 'password';
    b.textContent = i.type === 'password' ? 'Show' : 'Hide';
  }));
  $('#logout').addEventListener('click', () => { A.logout(); draw(); toast('Logged out.'); });

  function draw() {
    const on = A.isLoggedIn();
    $('#out').hidden = on; $('#in').hidden = !on;
    if (!on) return;
    $('#hello').textContent = `Hi, ${A.getUser().name}`;
    $('#mail').textContent = A.getUser().email;
    const o = A.orders();
    $('#orders').innerHTML = o.length ? o.map((x) => {
      const items = x.items.filter((i) => byId(i.id));
      return `<li class="py-6 border-t rule">
        <div class="flex flex-wrap justify-between gap-x-6 gap-y-1"><p class="font-semibold">${esc(x.id)}</p><p>${new Date(x.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p><p>${esc(x.status)}</p><p class="font-semibold">${money(x.total)}</p></div>
        <div class="flex flex-wrap gap-2 mt-4">${items.map((i) => { const p = byId(i.id); return `<a class="tile w-20" style="background:${p.tone}" href="product.html?id=${p.id}" aria-label="${esc(p.title)}, ${esc(i.size)}, quantity ${esc(i.qty)}"><img src="${p.img}" alt=""></a>`; }).join('')}</div></li>`;
    }).join('') : '<li class="py-6 border-t rule soft">No orders yet. Your demo orders will show up here.</li>';
  }
  addEventListener('fm:orders', draw);
  tab(url.get('mode') === 'register' ? 'register' : 'login');
  draw();
})();
