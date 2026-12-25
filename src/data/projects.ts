// Projects. The texts and pictures live in src/content/projects/<page-address>.json and are edited in /admin.
// This file only checks them, reads the picture sizes and puts them in order.
import { load, text, link, upload, imageSize, fileKB, checkLink, z } from './load';

const figSchema = z.object({ src: upload, alt: text, caption: text, pdf: upload.optional() });
const list = z.array(text).min(1);
const schema = z.object({
  title: text,
  position: z.number().optional(),
  summary: text,
  cover: z.object({ src: upload, alt: text }),
  cat: z.enum(['field', 'lab', 'numerical', 'review']),
  group: z.enum(['Research and manuscripts', 'Field and laboratory', 'Numerical practice']),
  area: text,
  kind: text,
  status: text,
  period: text.default(''),
  tags: z.array(text).default([]),
  role: text,
  supervisor: text.optional(),
  keyOutput: text,
  context: list,
  methods: list,
  blocks: z.array(z.object({
    heading: text,
    tag: text.optional(),
    points: list.optional(),
    body: list.optional(),
    figs: z.array(figSchema).optional(),
    // 'pile': the interactive charts of the pile tests (src/data/pile-tests.ts)
    charts: z.enum(['pile']).optional(),
  })).optional(),
  evidence: z.array(figSchema).optional(),
  evidenceNote: text.optional(),
  scope: text,
  publication: text,
  outputs: z.array(z.object({ label: text, href: link.optional(), file: upload.optional() })).default([]),
  // 'glass': plain dark page with soft, blurred light instead of the contour lines
  backdrop: z.enum(['glass']).optional(),
});

type Raw = z.infer<typeof schema>;
type RawBlock = NonNullable<Raw['blocks']>[number];
export type Fig = z.infer<typeof figSchema> & { w: number; h: number; pdfKB?: number };
export type Block = Omit<RawBlock, 'figs'> & { figs?: Fig[] };
export type Project = Omit<Raw, 'cover' | 'evidence' | 'blocks' | 'outputs'> & {
  slug: string;
  cover: Raw['cover'] & { w: number; h: number };
  evidence?: Fig[];
  blocks?: Block[];
  outputs: { label: string; href?: string }[];
};

const files = import.meta.glob<unknown>('../content/projects/*.json', { eager: true, import: 'default' });
const slugOf = (path: string) => path.split('/').pop()!.replace(/\.json$/, '');
const slugs = Object.keys(files).map(slugOf);

const all: Project[] = await Promise.all(Object.entries(files).map(async ([path, data]) => {
  const slug = slugOf(path);
  const file = `projects/${slug}.json`;
  const p = load(file, data, schema);
  const figs = (list?: z.infer<typeof figSchema>[]) => list && Promise.all(list.map(async (f): Promise<Fig> => ({
    ...f,
    ...(await imageSize(file, f.src)),
    ...(f.pdf ? { pdfKB: fileKB(file, f.pdf) } : {}),
  })));
  return {
    ...p,
    slug,
    cover: { ...p.cover, ...(await imageSize(file, p.cover.src)) },
    evidence: await figs(p.evidence),
    blocks: p.blocks && await Promise.all(p.blocks.map(async (b) => ({ ...b, figs: await figs(b.figs) }))),
    outputs: p.outputs.map(({ label, href, file: doc }) => {
      const to = doc ?? href;
      if (to) checkLink(file, to, slugs);
      return { label, href: to };
    }),
  };
}));

export const cats = [
  { id: 'field', label: 'Field' },
  { id: 'lab', label: 'Laboratory' },
  { id: 'numerical', label: 'Numerical and data' },
  { id: 'review', label: 'Review' },
] as const;

// Order of the cards: the "position" number of each project (1 is the large first card). New projects without one go last.
const place = (p: Project) => p.position ?? 999;
export const cards = [...all].sort((a, b) => place(a) - place(b) || a.title.localeCompare(b.title));

// Order of "Previous" and "Next" on the project pages: by group. The ERT survey comes before the pile tests here.
const groups = ['Research and manuscripts', 'Field and laboratory', 'Numerical practice'];
const walk = (p: Project) => (p.slug === 'ert-survey' ? 2.5 : place(p));
export const projects: Project[] = groups.flatMap((g) => cards.filter((p) => p.group === g).sort((a, b) => walk(a) - walk(b)));
