/* Contact form: validates in place. Not connected to an inbox yet (demo). */
(function () {
  const { $, validEmail } = window.FM;
  const form = $('#contactForm');
  const rules = {
    cName: [(v) => v.trim().length > 1, 'Tell us your name.'],
    cEmail: [validEmail, 'Enter an email like you@example.com.'],
    cMessage: [(v) => v.trim().length > 9, 'Write at least a sentence.']
  };
  const check = (id) => {
    const i = $('#' + id);
    const ok = rules[id][0](i.value);
    i.setAttribute('aria-invalid', !ok);
    $(`#${id}Err`).textContent = ok ? '' : rules[id][1];
    return ok;
  };
  Object.keys(rules).forEach((id) => $('#' + id).addEventListener('input', () => { if ($('#' + id).getAttribute('aria-invalid') === 'true') check(id); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((id) => !check(id));
    if (bad.length) { $('#' + bad[0]).focus(); return; }
    form.hidden = true;
    const done = $('#contactDone');
    done.hidden = false;
    done.focus();
  });
  $('#contactAgain').addEventListener('click', () => { form.reset(); form.hidden = false; $('#contactDone').hidden = true; $('#cName').focus(); });
})();
