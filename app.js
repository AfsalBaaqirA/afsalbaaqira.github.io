const sections = {
  about: {
    number: '01',
    label: 'A LITTLE ABOUT ME',
    caption: 'A practice of building with care.',
    aria: 'Abstract warm-toned placeholder illustration for the About section'
  },
  projects: {
    number: '02',
    label: 'SELECTED PROJECTS',
    caption: 'Ideas made tangible.',
    aria: 'Abstract warm-toned placeholder illustration for the Projects section'
  },
  research: {
    number: '03',
    label: 'RESEARCH & CURIOSITY',
    caption: 'Follow the interesting questions.',
    aria: 'Abstract warm-toned placeholder illustration for the Research section'
  },
  toolkit: {
    number: '04',
    label: 'TOOLS & PRACTICE',
    caption: 'A toolkit, not a template.',
    aria: 'Abstract warm-toned placeholder illustration for the Toolkit section'
  }
};

const tabs = [...document.querySelectorAll('[data-tab]')];
const panels = [...document.querySelectorAll('[data-panel]')];
const visual = document.querySelector('#visual-frame');
const visualNumber = document.querySelector('#visual-number');
const visualLabel = document.querySelector('#visual-label');
const visualCaption = document.querySelector('#visual-caption');
const year = document.querySelector('#year');

function activateSection(name, options = {}) {
  if (!sections[name]) return;

  for (const tab of tabs) {
    const active = tab.dataset.tab === name;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  }

  for (const panel of panels) {
    const active = panel.dataset.panel === name;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  }

  const item = sections[name];
  visual.dataset.visual = name;
  visual.setAttribute('aria-label', item.aria);
  visualNumber.textContent = item.number;
  visualLabel.textContent = item.label;
  visualCaption.textContent = item.caption;

  document.querySelector('.content-column').scrollTop = 0;

  if (options.updateHash !== false) {
    history.replaceState(null, '', `#${name}`);
  }
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => activateSection(tab.dataset.tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? tabs.length - 1
      : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    activateSection(tabs[nextIndex].dataset.tab);
  });
}

const initial = window.location.hash.slice(1);
activateSection(sections[initial] ? initial : 'about', { updateHash: false });
year.textContent = new Date().getFullYear();
