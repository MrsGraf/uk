const steps = Array.from(document.querySelectorAll('.paper[id]'));
const stepLinks = Array.from(document.querySelectorAll('.step-nav a'));

function showCurrentStep() {
  const match = steps.find(step => '#' + step.id === location.hash);
  const current = match || steps[0];

  for (const step of steps) {
    step.hidden = step !== current;
  }
  for (const link of stepLinks) {
    if (link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'step');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  if (match) {
    current.querySelector('h2').focus({ preventScroll: true });
    current.scrollIntoView();
  }
}

if (steps.length) {
  showCurrentStep();
  window.addEventListener('hashchange', showCurrentStep);
  for (const button of document.querySelectorAll('[data-print]')) {
    button.hidden = false;
    button.addEventListener('click', () => window.print());
  }
}
