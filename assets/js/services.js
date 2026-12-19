/* Help page: return form. Orders live in this browser only (demo). */
(function () {
  const { $, toast } = window.FM;
  const A = window.FM_AUTH;
  const form = $('#returnForm');
  function draw() {
    const open = A.orders().filter((o) => o.status === 'Placed');
    const ready = A.isLoggedIn() && open.length > 0;
    form.hidden = !ready;
    $('#returnEmpty').hidden = ready;
    $('#returnEmptyText').textContent = A.isLoggedIn() ? 'You have no orders to return yet.' : 'Log in to see the orders you can return.';
    $('#returnEmptyLink').textContent = A.isLoggedIn() ? 'Go to the shop' : 'Log in';
    $('#returnEmptyLink').href = A.isLoggedIn() ? 'products.html' : 'auth.html?redirect=' + encodeURIComponent('services.html#returns');
    $('#rOrder').innerHTML = open.map((o) => `<option value="${window.FM.esc(o.id)}">${window.FM.esc(o.id)}, ${window.FM.money(o.total)}</option>`).join('');
  }
  const kind = () => form.elements.kind.value;
  form.addEventListener('change', () => { $('#rSizeWrap').hidden = kind() !== 'Exchange'; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = $('#rOrder').value;
    const k = kind();
    A.saveOrders(A.orders().map((o) => (o.id === id ? { ...o, status: k + ' requested' } : o)));
    toast(`${k} requested for ${id} (demo).`);
    draw();
  });
  addEventListener('fm:orders', draw);
  draw();
})();
