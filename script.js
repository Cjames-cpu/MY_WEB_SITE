const tabs = Array.from(document.querySelectorAll('.tab'));
const panels = Array.from(document.querySelectorAll('.panel'));

function activate(targetId) {
  tabs.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.target === targetId));
  panels.forEach((panel) => panel.classList.toggle('is-active', panel.id === targetId));
  try {
    history.replaceState(null, '', `#${targetId}`);
  } catch (_) {
    /* no-op */
  }
}

tabs.forEach((btn) => {
  btn.addEventListener('click', () => activate(btn.dataset.target));
});

// Initialize from URL hash if present
const hash = (location.hash || '#life').replace('#', '');
activate(['life','sip','health','general','irdai','others'].includes(hash) ? hash : 'life');

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


