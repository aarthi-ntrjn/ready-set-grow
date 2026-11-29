// Adds a floating "back to top" button to the page. It appears once you scroll down.
(function () {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'back-to-top';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';
  button.textContent = '\u2191';
  button.hidden = true;

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  function update() {
    button.hidden = window.scrollY < 300;
  }

  window.addEventListener('scroll', update, { passive: true });
  document.body.append(button);
  update();
})();
