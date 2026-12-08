const steps = Array.from(document.querySelectorAll('.paper[id]'));
const stepNav = document.querySelector('.step-nav');
const stepLinks = Array.from(stepNav.querySelectorAll('a'));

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
    if (current.getBoundingClientRect().top < stepNav.getBoundingClientRect().bottom) {
      current.scrollIntoView({ block: 'start' });
    }
  }
}

if (steps.length) {
  showCurrentStep();
  window.addEventListener('hashchange', showCurrentStep);
}
