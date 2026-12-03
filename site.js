const inquiry = document.querySelector('#inquiry');

inquiry.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(inquiry);
  const subject = fields.get('subject').trim();
  const message = fields.get('message').trim();
  const status = inquiry.querySelector('.status');

  if (!subject || !message) {
    status.textContent = 'Bitte geben Sie ein Thema und eine Nachricht ein.';
    inquiry.elements[subject ? 'message' : 'subject'].focus();
    return;
  }

  const draft = new Blob([`Betreff: ${subject}\n\n${message}\n`], {
    type: 'text/plain;charset=utf-8',
  });
  const url = URL.createObjectURL(draft);
  const download = document.createElement('a');
  download.href = url;
  download.download = 'anfrage-lieschen-mueller.txt';
  document.body.append(download);
  download.click();
  download.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Der Download Ihres Anfrageentwurfs wurde gestartet.';
});

inquiry.querySelector('button').disabled = false;
