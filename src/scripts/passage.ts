// One transition for every jump on the site: the view you leave rushes past, the next one opens behind it.
// Page changes use the browser's own cross-document view transitions (CSS). This does the same for jumps inside a page.
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** Runs `move` (which changes the scroll position) inside the site's transition; plain and instant where that is not wanted. */
export function passage(move: () => void) {
  const root = document.documentElement;
  const go = () => {
    root.style.scrollBehavior = 'auto';
    move();
    root.style.scrollBehavior = '';
  };
  if (!document.startViewTransition || calm.matches) go();
  else document.startViewTransition(go);
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.target || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
  const to = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!to || !document.startViewTransition || calm.matches || a.classList.contains('skip')) return;
  e.preventDefault();
  passage(() => {
    if (a.hash !== location.hash) history.pushState(null, '', a.hash);
    to.scrollIntoView();
    if (!to.hasAttribute('tabindex')) to.tabIndex = -1;
    to.focus({ preventScroll: true });
  });
});
