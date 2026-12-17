'use strict';
const links = Array.from(document.querySelectorAll('nav a'));
const current = () => {
  for (const link of links) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
};
window.addEventListener('hashchange', current);
current();
const button = document.querySelector('#copy-hash');
const hash = document.querySelector('#hash');
const status = document.querySelector('#copy-status');
if (button && hash && status) {
  button.hidden = false;
  button.setAttribute('aria-label', 'نسخ بصمة SHA-256');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(hash.textContent.trim());
      status.textContent = 'تم نسخ البصمة.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(hash);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      status.textContent = 'تم تحديد البصمة. اضغط Ctrl+C لنسخها.';
    }
  });
}

