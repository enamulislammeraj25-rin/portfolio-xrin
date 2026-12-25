// Reads the JSON files that the admin panel (/admin) writes, and checks them at build time.
// If something required is missing, the build stops with a plain message, so the live site keeps its last good version.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { imageMetadata } from 'astro/assets/utils';
import { z } from 'astro/zod';

export { z };

const PUBLIC = `${process.cwd()}/public`;
const fail = (file: string, problems: string[]): never => {
  throw new Error(`\n\nCONTENT PROBLEM in src/content/${file}\n${problems.map((p) => `  - ${p}`).join('\n')}\nOpen this entry in the admin panel, fix it and save again.\n`);
};

/** The panel leaves empty optional fields behind ("", [], null). Drop them, so "empty" and "missing" mean the same. */
function clean(v: unknown): unknown {
  if (typeof v === 'string') return v.trim() === '' ? undefined : v.trim();
  if (Array.isArray(v)) {
    const a = v.map(clean).filter((x) => x !== undefined);
    return a.length ? a : undefined;
  }
  if (v && typeof v === 'object') {
    const o = Object.entries(v).map(([k, x]) => [k, clean(x)] as const).filter(([, x]) => x !== undefined);
    return o.length ? Object.fromEntries(o) : undefined;
  }
  return v ?? undefined;
}

export function load<T extends z.ZodType>(file: string, data: unknown, schema: T): z.infer<T> {
  const r = schema.safeParse(clean(data) ?? (Array.isArray(data) ? [] : {}));
  if (r.success) return r.data;
  return fail(file, r.error.issues.map((i) => {
    const where = i.path.map((k) => (typeof k === 'number' ? `item ${k + 1}` : String(k))).join(' > ') || 'file';
    return `"${where}": ${/received undefined/.test(i.message) ? 'this field is empty but the site needs it' : i.message}`;
  }));
}

export const text = z.string();
export const link = z.string().regex(/^(https?:\/\/|\/|#|mailto:)\S*$/, 'must be a full web address that starts with https://, or a page of this site that starts with /');
export const upload = z.string().regex(/^\//, 'must be a file uploaded to this site');

const onDisk = (src: string) => PUBLIC + decodeURI(src.split(/[?#]/)[0]);

/** Real pixel size of an uploaded picture, so nobody has to type it. */
export async function imageSize(file: string, src: string): Promise<{ w: number; h: number }> {
  const path = onDisk(src);
  if (!existsSync(path)) fail(file, [`the picture ${src} is not on the site. Upload it again.`]);
  try {
    const m = await imageMetadata(readFileSync(path), src);
    return m.orientation && m.orientation > 4 ? { w: m.height, h: m.width } : { w: m.width, h: m.height };
  } catch {
    return fail(file, [`${src} is not a picture the site can read. Use a JPG, PNG or WebP file.`]);
  }
}

export function fileKB(file: string, src: string): number {
  const path = onDisk(src);
  if (!existsSync(path)) fail(file, [`the file ${src} is not on the site. Upload it again.`]);
  return Math.round(statSync(path).size / 1024);
}

/** Links inside the site must lead somewhere. */
export function checkLink(file: string, href: string, slugs: string[]) {
  const project = href.match(/^\/research\/([^/#?]+)/)?.[1];
  if (project && !slugs.includes(project)) fail(file, [`the link ${href} leads to a project page that does not exist.`]);
  if (/^\/(files|img)\//.test(href)) fileKB(file, href);
}

/** For text that is placed as HTML (titles with <b>/<i>). Only the markup we add ourselves may count. */
export const plain = (s: string) => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
