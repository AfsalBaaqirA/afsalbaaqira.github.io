const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const routeCache = new Map();
let navigationToken = 0;

function normalizePath(pathname) {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

function isRouteLink(link) {
  const url = new URL(link.href, window.location.href);
  return url.origin === window.location.origin && ['/about/', '/projects/', '/research/', '/toolkit/'].includes(normalizePath(url.pathname));
}

async function fetchRouteText(destination) {
  const key = destination.href;
  if (!routeCache.has(key)) {
    routeCache.set(key, fetch(destination.href, { headers: { Accept: 'text/html' } }).then(response => {
      if (!response.ok) throw new Error(`Route request failed: ${response.status}`);
      return response.text();
    }));
  }
  return routeCache.get(key);
}

function parseRoute(html) {
  return new DOMParser().parseFromString(html, 'text/html');
}

function updateNavigation(destination) {
  document.querySelectorAll('[data-route-link]').forEach(link => {
    const active = normalizePath(new URL(link.href, window.location.href).pathname) === normalizePath(destination.pathname);
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function applyRoute(nextDocument, destination) {
  const currentPanel = document.querySelector('.content-panel');
  const nextPanel = nextDocument.querySelector('.content-panel');
  const currentVisual = document.querySelector('#visual-frame');
  const nextVisual = nextDocument.querySelector('#visual-frame');

  if (!currentPanel || !nextPanel || !currentVisual || !nextVisual) {
    throw new Error('Route markup is incomplete');
  }

  currentPanel.replaceWith(document.importNode(nextPanel, true));

  currentVisual.dataset.visual = nextVisual.dataset.visual;
  currentVisual.setAttribute('aria-label', nextVisual.getAttribute('aria-label') || '');
  const currentNumber = currentVisual.querySelector('#visual-number');
  const nextNumber = nextVisual.querySelector('#visual-number');
  const currentLabel = currentVisual.querySelector('#visual-label');
  const nextLabel = nextVisual.querySelector('#visual-label');
  const currentCaption = currentVisual.querySelector('#visual-caption');
  const nextCaption = nextVisual.querySelector('#visual-caption');

  if (currentNumber && nextNumber) currentNumber.textContent = nextNumber.textContent;
  if (currentLabel && nextLabel) currentLabel.textContent = nextLabel.textContent;
  if (currentCaption && nextCaption) currentCaption.textContent = nextCaption.textContent;

  document.title = nextDocument.title;
  updateNavigation(destination);
  window.scrollTo(0, 0);
}

async function navigate(destination, { push = true } = {}) {
  const token = ++navigationToken;
  const visual = document.querySelector('#visual-frame');

  try {
    document.body.classList.add('page-leaving');
    const html = await fetchRouteText(destination);
    if (token !== navigationToken) return;
    const nextDocument = parseRoute(html);
    const apply = () => {
      applyRoute(nextDocument, destination);
      if (push) history.pushState({}, '', destination.href);
    };

    if (document.startViewTransition) {
      const transition = document.startViewTransition(apply);
      await transition.finished.catch(() => {});
    } else {
      visual?.classList.add('is-switching');
      await new Promise(resolve => setTimeout(resolve, 160));
      apply();
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
  } catch {
    window.location.href = destination.href;
  } finally {
    if (token === navigationToken) {
      document.body.classList.remove('page-leaving');
      visual?.classList.remove('is-switching');
    }
  }
}

const spaLinks = document.querySelectorAll('a[data-route-link], a.wordmark, .hero-actions a[href^="/"]');

for (const link of spaLinks) {
  if (!isRouteLink(link)) continue;

  link.addEventListener('pointerenter', () => {
    fetchRouteText(new URL(link.href, window.location.href)).catch(() => {});
  }, { passive: true });
  link.addEventListener('focus', () => {
    fetchRouteText(new URL(link.href, window.location.href)).catch(() => {});
  });

  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const destination = new URL(link.href, window.location.href);
    destination.hash = '';
    if (normalizePath(destination.pathname) === normalizePath(window.location.pathname)) {
      return;
    }
    event.preventDefault();
    navigate(destination);
  });
}

window.addEventListener('popstate', () => {
  navigate(new URL(window.location.href), { push: false });
});

window.addEventListener('pageshow', () => {
  document.body.classList.remove('page-leaving');
  document.querySelector('#visual-frame')?.classList.remove('is-switching');
});
