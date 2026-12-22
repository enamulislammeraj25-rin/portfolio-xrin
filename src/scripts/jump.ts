// The round arrow button: points down in the upper half of a page and up in the lower half. Its ring shows how far down you are.
import { passage } from './passage';

const btn = document.querySelector<HTMLButtonElement>('.jump');
if (btn) {
  const root = document.documentElement;
  const room = () => root.scrollHeight - innerHeight;
  let up = false;
  const update = () => {
    const max = room();
    btn.hidden = max < innerHeight * 0.4; // nothing to jump to on a short page
    const at = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    btn.style.setProperty('--at', at.toFixed(4));
    up = at > 0.5;
    btn.classList.toggle('up', up);
    const label = up ? 'Back to the top of the page' : 'Go to the bottom of the page';
    if (btn.getAttribute('aria-label') !== label) btn.setAttribute('aria-label', label);
  };
  btn.addEventListener('click', () => {
    const y = up ? 0 : room();
    passage(() => { scrollTo(0, y); update(); });
  });
  addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(document.body);
  update();
}
