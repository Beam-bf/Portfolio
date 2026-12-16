const copyButton = document.getElementById('copy');
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.setAttribute('aria-live', 'polite');
  let reset;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(document.querySelector('a[href^="mailto:"]').textContent);
      copyButton.textContent = 'Copied!';
    } catch {
      copyButton.textContent = 'Select the address to copy it';
    }
    reset = setTimeout(() => { copyButton.textContent = 'Copy email'; }, 3000);
  });
}
