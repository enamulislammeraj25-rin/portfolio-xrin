const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lens = matchMedia('(hover: hover) and (pointer: fine)').matches;

document.querySelectorAll<HTMLElement>('[data-px]').forEach((box) => {
  const view = box.querySelector<HTMLElement>('.px-v')!, pics = [...view.querySelectorAll('img')], n = pics.length;
  const cap = box.querySelector('.px-c span')!, pdf = box.querySelector<HTMLAnchorElement>('.px-c a')!, thumbs = [...box.querySelectorAll<HTMLButtonElement>('.px-t button')];
  const glass = view.querySelector<HTMLElement>('.px-g')!;
  let at = 0;
  box.classList.add('live');
  const slot = (i: number) => { const d = (i - at + n) % n; return d === 0 ? '0' : d === 1 ? '1' : d === n - 1 ? '-1' : 'x'; };

  function show(i: number, dir = 1) {
    i = (i + n) % n; if (i === at) return;
    const old = pics[at], cur = pics[i]; at = i;
    view.classList.remove('zoom');
    pics.forEach((m, k) => { m.dataset.p = slot(k); m.getAnimations().forEach((a) => a.id === 'pass' && a.cancel()); });
    if (!calm) {
      const mid = 'translate(-50%,-50%)', opt = { duration: 620, id: 'pass' };
      // forward: the current picture rushes past you. Back: the earlier one comes back from in front.
      if (dir > 0) { const gone = old.animate([{ transform: `${mid} scale(1)`, opacity: 1, filter: 'blur(0)', zIndex: 5 }, { transform: `${mid} scale(1.35)`, opacity: 0, filter: 'blur(7px)', zIndex: 5 }], { ...opt, easing: 'cubic-bezier(.5,0,.8,.5)' }); gone.onfinish = () => old.animate([{ opacity: 0 }, {}], 400); }
      else cur.animate([{ transform: `${mid} scale(1.35)`, opacity: 0, filter: 'blur(7px)', zIndex: 5 }, { transform: `${mid} scale(1)`, opacity: 1, filter: 'blur(0)', zIndex: 5 }], { ...opt, easing: 'cubic-bezier(.2,.6,.3,1)' });
      cap.parentElement!.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], 700);
    }
    cap.textContent = cur.dataset.cap ?? ''; pdf.hidden = !cur.dataset.pdf; if (cur.dataset.pdf) pdf.href = cur.dataset.pdf;
    thumbs.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  }
  thumbs.forEach((b, i) => b.addEventListener('click', () => show(i, i > at ? 1 : -1)));
  view.querySelector('.next')?.addEventListener('click', () => show(at + 1, 1));
  view.querySelector('.prev')?.addEventListener('click', () => show(at - 1, -1));
  pics.forEach((m) => m.addEventListener('click', () => { if (m.dataset.p === '1') show(at + 1, 1); else if (m.dataset.p === '-1') show(at - 1, -1); }));
  box.addEventListener('keydown', (e) => { if (n < 2) return; if (e.key === 'ArrowRight') show(at + 1, 1); if (e.key === 'ArrowLeft') show(at - 1, -1); });
  let x0 = 0;
  view.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  view.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (n > 1 && Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); }, { passive: true });

  // hand lens, only on model figures, which have the resolution for it
  if (lens) {
    const Z = 2.2;
    view.addEventListener('pointermove', (e) => {
      const m = pics[at], r = m.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const on = 'fig' in m.dataset && e.target === m && !m.getAnimations().length;
      view.classList.toggle('zoom', on); if (!on) return;
      const v = view.getBoundingClientRect(), R = glass.offsetWidth / 2;
      glass.style.transform = `translate(${e.clientX - v.left - R}px,${e.clientY - v.top - R}px)`;
      glass.style.backgroundImage = `url("${m.src}")`;
      glass.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
      glass.style.backgroundPosition = `${R - x * Z}px ${R - y * Z}px`;
    }, { passive: true });
    view.addEventListener('pointerleave', () => view.classList.remove('zoom'));
  }
});
