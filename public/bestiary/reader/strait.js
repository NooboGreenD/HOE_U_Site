/* The sea district has its own index: it is deliberately outside the 21-province catalogue. */
'use strict';

(() => {
  const section = document.querySelector('#strait');
  if (!section) return;
  const controls = [...section.querySelectorAll('[data-strait-filter]')];
  const cards = [...section.querySelectorAll('.strait-card')];
  const count = section.querySelector('#strait-count');
  const empty = section.querySelector('#strait-empty');
  const editorialSelect = section.querySelector('#strait-editorial-filter');
  let activeArea = 'all';
  let activeEditorialStatus = document.querySelector('#editorial-filter')?.value || '';

  function apply() {
    let visible = 0;
    for (const card of cards) {
      const areaMatches = activeArea === 'all' || card.dataset.straitArea === activeArea;
      const statusMatches = !activeEditorialStatus || card.dataset.editorialStatus === activeEditorialStatus;
      const show = areaMatches && statusMatches && card.dataset.editorialStatus === 'concept';
      card.hidden = !show;
      if (show) visible += 1;
    }
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.dataset.straitFilter === activeArea));
    }
    if (editorialSelect) editorialSelect.value = activeEditorialStatus;
    empty.hidden = visible > 0;
    count.textContent = `Показано ${visible} из ${cards.length}`;
  }

  for (const button of controls) {
    button.addEventListener('click', () => {
      activeArea = button.dataset.straitFilter;
      apply();
    });
  }

  document.addEventListener('editorial-status-change', event => {
    activeEditorialStatus = event.detail?.value || '';
    apply();
  });

  apply();
})();
