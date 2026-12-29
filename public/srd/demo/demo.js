// SRD’s exported script owns the tabs, partner cards, dialogs and accordion.
jQuery(function ($) {
  const demo = document.body.dataset.demo;
  const content = document.querySelector('.demo-content');

  // Start with a real example, using the same toggle as the visitor.
  if (demo === 'projects') {
    content.querySelector('#pp-acc-tip[aria-expanded="false"]')?.click();
  }

  const cards = [...content.querySelectorAll('.pp-card')];
  function syncCard(card) {
    const open = document.body.classList.contains('pp-touch')
      ? card.classList.contains('is-flipped')
      : card.matches(':hover, :focus-within');
    const front = card.querySelector('.pp-card-front');
    const back = card.querySelector('.pp-card-back');
    front.setAttribute('aria-hidden', String(open));
    back.setAttribute('aria-hidden', String(!open));
    // Keep the back off the tab path, but let the dialog restore focus on close.
    back.querySelectorAll('.pp-project-btn').forEach(button => { button.tabIndex = open ? 0 : -1; });
  }

  cards.forEach(card => {
    card.tabIndex = 0;
    for (const type of ['mouseenter', 'mouseleave', 'focusin']) {
      card.addEventListener(type, () => syncCard(card));
    }
    card.addEventListener('focusout', () => queueMicrotask(() => syncCard(card)));
    card.addEventListener('keydown', event => {
      if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      document.body.classList.add('pp-touch');
      card.click();
    });
    syncCard(card);
  });
  // The original tap handler closes other cards when a different one opens.
  $(document).on('click', '.pp-card', () => cards.forEach(syncCard));

  const tabs = [...content.querySelectorAll('.pp-tab')];
  const syncTabs = () => tabs.forEach(tab => {
    tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
  });
  tabs.forEach(tab => tab.addEventListener('click', syncTabs));
  syncTabs();

  // Measure the content rather than the viewport so the embed can shrink again.
  const reportSize = () => parent.postMessage({
    type: 'srd-demo-size', demo, height: Math.ceil(content.getBoundingClientRect().height),
  }, location.origin);
  new ResizeObserver(reportSize).observe(content);
  window.addEventListener('load', reportSize);
  window.addEventListener('pageshow', reportSize);
  window.addEventListener('message', event => {
    if (event.origin === location.origin && event.source === parent && event.data?.type === 'srd-demo-measure') reportSize();
  });
  reportSize();
});
