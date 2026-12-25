// Opens photographs, figures, PDFs and videos on top of the project page. There is no download button and no right-click
// menu on them. PDFs are drawn page by page with pdf.js, which is fetched only when the first PDF is opened.
import type { PDFDocumentLoadingTask, PDFPageProxy, RenderTask } from 'pdfjs-dist';

const box = document.querySelector<HTMLDialogElement>('.vw')!;
const stage = box.querySelector<HTMLElement>('.vw-stage')!;
const cap = box.querySelector<HTMLElement>('#vw-cap')!;
const act = (name: string) => box.querySelector<HTMLButtonElement>(`[data-do="${name}"]`)!;
const STEPS = [1, 1.5, 2, 3];

let group: HTMLElement[] = [];
let at = 0;
let zoom = 0;
let resize = () => {};
let cleanup = () => {};
let turn = 0; // changes with every item, so a slow PDF never lands on top of the next one

function setZoom(z: number) {
  const next = Math.max(0, Math.min(STEPS.length - 1, z));
  const cx = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth;
  const cy = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
  zoom = next;
  resize();
  stage.scrollLeft = cx * stage.scrollWidth - stage.clientWidth / 2;
  stage.scrollTop = cy * stage.scrollHeight - stage.clientHeight / 2;
  act('out').disabled = zoom === 0;
  act('in').disabled = zoom === STEPS.length - 1;
  stage.classList.toggle('zoomed', zoom > 0);
}

/** The free space inside the stage, without its padding. */
function room() {
  const s = getComputedStyle(stage);
  return { w: stage.clientWidth - parseFloat(s.paddingLeft) * 2, h: stage.clientHeight - parseFloat(s.paddingTop) * 2 };
}

function showPicture(b: HTMLElement) {
  const img = new Image();
  const w = Number(b.dataset.w), h = Number(b.dataset.h);
  img.alt = b.querySelector('img')?.alt ?? '';
  img.draggable = false;
  img.src = b.dataset.src!;
  img.addEventListener('click', () => setZoom(zoom ? 0 : 2));
  stage.append(img);
  resize = () => {
    const r = room();
    img.style.width = `${Math.round(w * Math.min(r.w / w, r.h / h, 1) * STEPS[zoom])}px`;
  };
}

function showVideo(b: HTMLElement) {
  const v = document.createElement('video');
  v.controls = true;
  v.playsInline = true;
  v.disablePictureInPicture = true;
  v.setAttribute('controlslist', 'nodownload noremoteplayback');
  v.setAttribute('aria-label', b.querySelector('img')?.alt ?? '');
  v.src = b.dataset.src!;
  v.autoplay = true;
  stage.append(v);
  resize = () => {};
  cleanup = () => { v.pause(); v.removeAttribute('src'); v.load(); };
}

const note = (text: string) => {
  const p = document.createElement('p');
  p.className = 'vw-note';
  p.setAttribute('role', 'status');
  p.textContent = text;
  stage.replaceChildren(p);
};

async function showPdf(b: HTMLElement) {
  const mine = turn;
  let task: PDFDocumentLoadingTask | undefined;
  let eye: IntersectionObserver | undefined;
  resize = () => {};
  cleanup = () => { eye?.disconnect(); task?.destroy(); };
  note('Opening the PDF…');
  try {
    const [pdfjs, worker] = await Promise.all([
      import('pdfjs-dist/legacy/build/pdf.min.mjs') as Promise<typeof import('pdfjs-dist')>,
      import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
    ]);
    if (mine !== turn) return;
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    task = pdfjs.getDocument({ url: b.dataset.src!, wasmUrl: '/pdfjs/wasm/', standardFontDataUrl: '/pdfjs/standard_fonts/' });
    const doc = await task.promise;
    const pages = await Promise.all(Array.from({ length: doc.numPages }, (_, i) => doc.getPage(i + 1)));
    if (mine !== turn) return;

    const near = new Set<HTMLElement>();
    const drawn = new Map<HTMLElement, { width: number; job: RenderTask }>();
    const sheets = new Map<HTMLElement, PDFPageProxy>();
    const drop = (el: HTMLElement) => { drawn.get(el)?.job.cancel(); drawn.delete(el); };
    const draw = (el: HTMLElement) => {
      const width = el.clientWidth;
      if (drawn.get(el)?.width === width) return;
      drop(el);
      const page = sheets.get(el)!;
      const base = page.getViewport({ scale: 1 });
      let scale = (width / base.width) * Math.min(devicePixelRatio || 1, 2);
      scale = Math.min(scale, Math.sqrt(16e6 / (base.width * base.height))); // the largest canvas an iPhone accepts
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      canvas.setAttribute('aria-hidden', 'true');
      const job = page.render({ canvas, viewport });
      drawn.set(el, { width, job });
      job.promise.then(() => { el.querySelector('canvas')?.remove(); el.prepend(canvas); }, () => {});
    };
    eye = new IntersectionObserver((list) => {
      for (const { target, isIntersecting } of list) {
        const el = target as HTMLElement;
        if (isIntersecting) { near.add(el); draw(el); }
        else { near.delete(el); drop(el); el.querySelector('canvas')?.remove(); }
      }
    }, { root: stage, rootMargin: '100% 0px' });

    stage.replaceChildren();
    pages.forEach((page, i) => {
      const { width, height } = page.getViewport({ scale: 1 });
      const el = document.createElement('div');
      el.className = 'vw-page';
      el.style.aspectRatio = `${width} / ${height}`;
      // the words of the page, for screen readers
      const words = document.createElement('p');
      words.className = 'sr';
      page.getTextContent().then((t) => {
        words.textContent = `Page ${i + 1} of ${pages.length}. ` + t.items.map((x) => ('str' in x ? x.str + (x.hasEOL ? ' ' : '') : '')).join('');
      }, () => {});
      el.append(words);
      sheets.set(el, page);
      stage.append(el);
    });
    let wait = 0;
    resize = () => {
      const r = room();
      sheets.forEach((page, el) => {
        const v = page.getViewport({ scale: 1 });
        // one page fits the window; a longer paper fills the width, up to a comfortable reading size
        const fit = pages.length === 1 ? Math.min(r.w, r.h * (v.width / v.height)) : Math.min(r.w, 920);
        el.style.width = `${Math.round(fit * STEPS[zoom])}px`;
      });
      clearTimeout(wait);
      wait = window.setTimeout(() => near.forEach(draw), 120);
    };
    resize();
    sheets.forEach((_, el) => eye!.observe(el));
  } catch {
    if (mine === turn) note('This PDF could not be opened. Check your connection and try again.');
  }
}

function show(i: number) {
  at = (i + group.length) % group.length;
  const b = group[at];
  turn++;
  cleanup();
  cleanup = () => {};
  stage.replaceChildren();
  cap.textContent = b.dataset.cap ?? '';
  box.dataset.kind = b.dataset.view;
  box.classList.toggle('many', group.length > 1);
  if (b.dataset.view === 'pdf') showPdf(b);
  else if (b.dataset.view === 'video') showVideo(b);
  else showPicture(b);
  setZoom(0);
  stage.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  const b = (e.target as Element).closest?.<HTMLElement>('[data-view]');
  if (!b) return;
  // pictures and videos of one group can be paged through; a PDF opens alone
  group = b.dataset.view === 'pdf' ? [b] : [...(b.closest('.figs')?.querySelectorAll<HTMLElement>('.fimg[data-view]') ?? [b])];
  box.showModal();
  show(group.indexOf(b));
  stage.focus({ preventScroll: true });
});

box.addEventListener('click', (e) => {
  const name = (e.target as Element).closest<HTMLElement>('[data-do]')?.dataset.do;
  if (name === 'close' || e.target === stage) box.close();
  else if (name === 'in') setZoom(zoom + 1);
  else if (name === 'out') setZoom(zoom - 1);
  else if (name === 'prev') show(at - 1);
  else if (name === 'next') show(at + 1);
});
box.addEventListener('close', () => { turn++; cleanup(); cleanup = () => {}; stage.replaceChildren(); });
box.addEventListener('keydown', (e) => {
  if ((e.target as Element).closest('video')) return;
  if (e.key === '+' || e.key === '=') setZoom(zoom + 1);
  else if (e.key === '-') setZoom(zoom - 1);
  else if (group.length > 1 && !zoom && e.key === 'ArrowLeft') show(at - 1);
  else if (group.length > 1 && !zoom && e.key === 'ArrowRight') show(at + 1);
  else return;
  e.preventDefault();
});
// swipe between pictures on a phone
let x0 = NaN;
stage.addEventListener('touchstart', (e) => { x0 = e.touches.length === 1 && !zoom && group.length > 1 && !(window.visualViewport!.scale > 1.01) ? e.touches[0].clientX : NaN; }, { passive: true });
stage.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - x0;
  if (Math.abs(dx) > 60) show(at + (dx < 0 ? 1 : -1));
  x0 = NaN;
});
window.addEventListener('resize', () => { if (box.open) resize(); });

// to look at, not to save
document.addEventListener('contextmenu', (e) => { if ((e.target as Element).closest?.('.vw,[data-view]')) e.preventDefault(); });
