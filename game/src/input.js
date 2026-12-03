// Keyboard, pointer and mobile controls all use the same delegated action path in main.js.
export function bindControls(root, handlers) {
  root.addEventListener('click', (event) => {
    const word = event.target.closest('[data-word]');
    if (word && !word.disabled) {
      handlers.pickWord(word.dataset.word);
      return;
    }
    const button = event.target.closest('[data-action]');
    if (!button || button.disabled) return;
    handlers.action(button.dataset.action);
  });
  root.addEventListener('submit', (event) => {
    if (!event.target.matches('[data-form="guess"]')) return;
    event.preventDefault();
    const input = event.target.elements.guess;
    handlers.guess(input.value);
  });
  root.addEventListener('input', (event) => {
    if (event.target.matches('.guess-input')) event.target.value = event.target.value.toUpperCase().replace(/[^A-Z]/g, '');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') handlers.action('home');
    if (event.key === 'Enter' && !event.target.closest('form') && root.querySelector('[data-action="continue"]')) handlers.action('continue');
  });
}
