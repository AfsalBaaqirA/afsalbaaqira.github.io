const year = document.querySelector('#year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const routeLinks = document.querySelectorAll('a[data-route-link]');

for (const link of routeLinks) {
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (destination.pathname === window.location.pathname) {
      return;
    }

    event.preventDefault();
    document.body.classList.add('page-leaving');
    window.setTimeout(() => {
      window.location.href = destination.href;
    }, 170);
  });
}

window.addEventListener('pageshow', () => {
  document.body.classList.remove('page-leaving');
});
