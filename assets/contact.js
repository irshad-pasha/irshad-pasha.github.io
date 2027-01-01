// Turns the contact form into a ready-written email in the visitor's own email app.
(() => {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('sent');

  const required = ['name', 'message'].map((id) => document.getElementById(id));
  const check = (el) => el.setCustomValidity(el.value.trim() ? '' : 'Please complete this field.');
  required.forEach((el) => el.addEventListener('input', () => check(el)));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    required.forEach(check);
    if (!form.reportValidity()) return;

    const name = form.elements.Name.value.trim();
    const subject = `${form.elements.Topic.value}, from ${name}`;
    const body = `Dear Irshad,\n\n${form.elements.Message.value.trim()}\n\nRegards,\n${name}`;
    const encode = (s) => encodeURIComponent(s.replace(/\r?\n/g, '\r\n'));
    window.location.href = `mailto:${form.dataset.email}?subject=${encode(subject)}&body=${encode(body)}`;

    // A web page cannot tell whether an email app opened, so always offer another way.
    const note = document.createElement('p');
    note.textContent = `Your email application should now be open. If it did not open, please copy the message and send it to ${form.dataset.email}.`;
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'button quiet';
    copy.textContent = 'Copy message';
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(body);
        copy.textContent = 'Copied';
      } catch {
        const box = form.elements.Message;
        box.focus();
        box.select();
        copy.textContent = 'Message selected, press Ctrl+C';
      }
    });
    status.replaceChildren(note, copy);
  });
})();
