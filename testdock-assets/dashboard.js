const demo = document.querySelector('#demo');
const detail = document.querySelector('#rb-run-detail');
const selection = detail.querySelector('[data-selection-text]');
const version = detail.querySelector('[data-run-version]');
const status = detail.querySelector('[data-run-status]');
const note = detail.querySelector('[data-run-note]');
const capture = detail.querySelector('[data-run-capture]');
const log = detail.querySelector('[data-run-log]');

demo.addEventListener('click', event => {
  const button = event.target.closest('[data-run]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;

  demo.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  selection.textContent = button.dataset.selection;
  version.textContent = button.dataset.version;
  status.textContent = button.dataset.label;
  note.textContent = button.dataset.note;
  log.textContent = button.dataset.log;
  capture.hidden = button.dataset.status !== 'ok' && button.dataset.status !== 'updated';
});
