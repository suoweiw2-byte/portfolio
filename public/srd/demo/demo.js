// Embedding and keyboard support; SRD's imported script owns the original interactions.
jQuery(function ($) {
  const isPartners = document.body.dataset.demo === 'partners';
  let guide;
  let guideProgress = 0;
  if (isPartners) {
    guide = document.createElement('aside');
    guide.className = 'demo-guide';
    guide.setAttribute('aria-label', 'How to explore the partners demo');
    guide.innerHTML = `<ol aria-label="Exploration steps">
      <li aria-current="step"><span class="demo-guide-number" aria-hidden="true">1</span>Category</li>
      <li><span class="demo-guide-number" aria-hidden="true">2</span>Partner</li>
      <li><span class="demo-guide-number" aria-hidden="true">3</span>Project</li>
    </ol><div class="demo-guide-detail"><p aria-live="polite">Choose a category to explore.</p>
      <button type="button" class="demo-guide-next" hidden>Continue to Projects <span aria-hidden="true">→</span></button>
    </div>`;
    document.querySelector('.pp-tabs').before(guide);
    guide.querySelector('.demo-guide-next').addEventListener('click', () => {
      parent.postMessage({ type: 'srd-demo-next', demo: 'partners' }, location.origin);
    });
  }
  const advanceGuide = (progress, message) => {
    if (!guide) return;
    guideProgress = guideProgress === 3 ? 3 : progress;
    guide.querySelectorAll('li').forEach((step, index) => {
      const done = index < guideProgress;
      step.dataset.done = String(done);
      if (index === guideProgress) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      step.querySelector('.demo-guide-number').textContent = done ? '✓' : String(index + 1);
    });
    const complete = guideProgress === 3;
    const instruction = complete ? 'Next, explore the research details.' : message;
    if (guide.querySelector('p').textContent !== instruction) guide.querySelector('p').textContent = instruction;
    guide.querySelector('.demo-guide-next').hidden = !complete;
  };
  const guidePartner = card => {
    const hasProjects = Boolean(card.querySelector('.pp-project-btn'));
    advanceGuide(hasProjects ? 2 : 1, hasProjects
      ? 'Select a project title to see its details.'
      : 'This card shows departments. Try another partner for projects.');
  };
  const cards = [...document.querySelectorAll('.pp-card')];
  cards.forEach(card => {
    card.tabIndex = 0;
    const syncFaces = open => {
      card.querySelector('.pp-card-front').setAttribute('aria-hidden', String(open));
      card.querySelector('.pp-card-back').setAttribute('aria-hidden', String(!open));
    };
    card.addEventListener('mouseenter', () => {
      if (!document.body.classList.contains('pp-touch')) { syncFaces(true); guidePartner(card); }
    });
    card.addEventListener('mouseleave', () => {
      if (!document.body.classList.contains('pp-touch') && !card.contains(document.activeElement)) {
        syncFaces(false);
        advanceGuide(1, 'Hover or tap a partner to reveal related work.');
      }
    });
    card.addEventListener('focusin', () => {
      if (!document.body.classList.contains('pp-touch')) { syncFaces(true); guidePartner(card); }
    });
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget)) {
        const revealed = card.matches(':hover') || card.classList.contains('is-flipped');
        syncFaces(revealed);
        if (!revealed) advanceGuide(1, 'Hover or tap a partner to reveal related work.');
      }
    });
    card.addEventListener('keydown', event => {
      if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
      event.preventDefault();
      document.body.classList.add('pp-touch');
      $(card).trigger('click');
    });
  });
  // Normalize hidden faces after the original mobile flip handler closes another card.
  $(document).on('click', '.pp-card', function () {
    if (!document.body.classList.contains('pp-touch')) return;
    let revealed = false;
    cards.forEach(card => {
      const open = card.classList.contains('is-flipped');
      card.querySelector('.pp-card-front').setAttribute('aria-hidden', String(open));
      card.querySelector('.pp-card-back').setAttribute('aria-hidden', String(!open));
      if (open) { revealed = true; guidePartner(card); }
    });
    if (!revealed) advanceGuide(1, 'Hover or tap a partner to reveal related work.');
  });
  const tabs = [...document.querySelectorAll('.pp-tab')];
  const syncTabs = () => tabs.forEach(tab => { tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1; });
  tabs.forEach(tab => tab.addEventListener('click', () => {
    syncTabs();
    advanceGuide(1, 'Hover or tap a partner to reveal related work.');
  }));
  syncTabs();
  $(document).on('click', '.pp-project-btn', () => advanceGuide(3));
  const hint = document.querySelector('.pp-card-hint');
  if (isPartners && hint) hint.remove();
  const reportSize = () => parent.postMessage({ type: 'srd-demo-size', demo: document.body.dataset.demo, height: document.querySelector('.demo-content').getBoundingClientRect().height }, location.origin);
  new ResizeObserver(reportSize).observe(document.querySelector('.demo-content'));
  window.addEventListener('load', reportSize);
  reportSize();
});
