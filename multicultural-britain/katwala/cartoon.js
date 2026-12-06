const cartoon = document.querySelector('.cartoon');

if (cartoon) {
  const markers = Array.from(cartoon.querySelectorAll('.cartoon-marker'));
  const panels = markers.map(marker => document.getElementById(marker.getAttribute('aria-controls')));

  if (markers.length && panels.every(Boolean)) {
    const setActiveMarker = active => {
      markers.forEach((marker, index) => {
        const isActive = marker === active;
        marker.setAttribute('aria-expanded', String(isActive));
        panels[index].hidden = !isActive;
      });
    };

    setActiveMarker(null);
    cartoon.querySelector('.cartoon-instruction').hidden = false;
    markers.forEach(marker => {
      marker.hidden = false;
      marker.addEventListener('click', () => {
        const isOpen = marker.getAttribute('aria-expanded') === 'true';
        setActiveMarker(isOpen ? null : marker);
      });
    });
    cartoon.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        const active = markers.find(marker => marker.getAttribute('aria-expanded') === 'true');
        if (active) {
          setActiveMarker(null);
          active.focus();
        }
      }
    });
  }
}
