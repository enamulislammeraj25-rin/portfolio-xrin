// Texts of the site. They live in src/content/*.json and are edited in /admin; this file checks and shapes them.
import { load, text, link, upload, checkLink, plain, slugify, z } from './load';
import { projects } from './projects';
import aboutJson from '../content/site/about.json';
import contactJson from '../content/site/contact.json';
import educationJson from '../content/site/education.json';
import skillsJson from '../content/site/skills.json';
import pathJson from '../content/site/path.json';
import directionsJson from '../content/site/directions.json';
import publicationsJson from '../content/publications.json';

const slugs = projects.map((p) => p.slug);

const about = load('site/about.json', aboutJson, z.object({
  position: text,
  department: text,
  lead: text,
  body: z.array(text).min(1),
  interests: z.array(text).min(1),
  description: text,
}));

export const contact = load('site/contact.json', contactJson, z.object({
  cv: upload,
  email: z.email('is not a correct email address'),
  emailInstitutional: z.email('is not a correct email address'),
  location: text,
  heading: text,
  text: text,
  address: text,
  links: z.array(z.object({ label: text, href: link })).default([]),
}));
checkLink('site/contact.json', contact.cv, slugs);

export const person = {
  name: 'Md Enamul Islam Bhuiyan Meraj',
  short: 'M. E. I. B. Meraj',
  nameLines: ['Md Enamul Islam', 'Bhuiyan'],
  surname: 'Meraj',
  role: about.position,
  dept: about.department,
  location: contact.location,
  email: contact.email,
  emailInstitutional: contact.emailInstitutional,
  // always this address; src/pages/cv.pdf.ts serves the newest uploaded CV there
  cv: '/cv.pdf',
  description: about.description,
};

export const links = contact.links;

export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/#contact' },
];

export const interests = about.interests;

const edu = load('site/education.json', educationJson, z.object({
  university: z.array(z.object({
    degree: text, school: text, place: text, period: text,
    grade: text.optional(), thesis: text.optional(), supervisor: text.optional(), coursework: text.optional(),
  })).default([]),
  school: z.array(z.object({ level: text, school: text, period: text, result: text.optional() })).default([]),
}));
export const education = edu.university;
export const schooling = edu.school;

const sk = load('site/skills.json', skillsJson, z.object({
  skills: z.array(z.object({ name: text, text: text })).default([]),
  awards: z.array(z.object({ name: text, by: text.optional(), year: text.optional() })).default([]),
}));
export const skills = sk.skills;
export const awards = sk.awards;

// Publications: one flat list in the panel, shown under these headings, in this order.
const kinds = [
  { group: 'Journal articles', home: true },
  { group: 'Conference papers', home: true },
  { group: 'Manuscripts in preparation', home: true },
  { group: 'Theses' },
  { group: 'Presentations' },
];
const pubs = load('publications.json', publicationsJson, z.array(z.object({
  type: z.enum(kinds.map((k) => k.group) as [string, ...string[]]),
  authors: text.optional(),
  year: text.optional(),
  title: text,
  journal: text.optional(),
  details: text.optional(),
  status: text,
  pdf: upload.optional(),
  project: text.optional(),
  links: z.array(z.object({ label: text, href: link })).default([]),
  apa: text.optional(),
  bibtex: text.optional(),
})));
type RawPub = (typeof pubs)[number];

const dot = (s: string) => (/[.?!]$/.test(s) ? s : `${s}.`);
/** One reference line: authors (own name bold), year, title, journal in italics, details. */
function reference(p: RawPub) {
  const who = p.authors && plain(p.authors).replace(/Meraj, M\. ?E\. ?I\. ?B\./, '<b>$&</b>');
  const head = [who && (p.year ? who : dot(who).replace('</b>.', '</b>')), p.year && `(${p.year}).`].filter(Boolean).join(' ');
  const details = p.details && plain(p.details);
  const where = p.journal
    ? dot(`<i>${plain(p.journal)}</i>${details ? (details.startsWith('(') ? ' ' : ', ') + details : ''}`)
    : details && dot(details);
  return [head, dot(plain(p.title)), where].filter(Boolean).join(' ');
}

export type Pub = { text: string; status: string; links: { label: string; href: string }[]; cite?: { apa?: string; bibtex?: string } };
export const publications: { group: string; home?: boolean; items: Pub[] }[] = kinds.map((k) => ({
  ...k,
  items: pubs.filter((p) => p.type === k.group).map((p) => {
    const all = [
      ...(p.pdf ? [{ label: 'PDF', href: p.pdf }] : []),
      ...p.links,
      // a deleted project simply loses its link
      ...(p.project && slugs.includes(p.project) ? [{ label: 'Project', href: `/research/${p.project}/` }] : []),
    ];
    all.forEach((l) => checkLink('publications.json', l.href, slugs));
    return { text: reference(p), status: p.status, links: all, cite: p.apa || p.bibtex ? { apa: p.apa, bibtex: p.bibtex } : undefined };
  }),
})).filter((g) => g.items.length > 0);

export const directions = load('site/directions.json', directionsJson, z.object({
  directions: z.array(z.object({ id: text.optional(), title: text, text: text, projects: z.array(text).default([]) })).min(1),
})).directions.map((d) => ({ id: d.id ?? slugify(d.title), t: d.title, d: d.text, projects: d.projects.filter((s) => slugs.includes(s)) }));

// About text is justified, so long words need places where they may break (shown as "|" here).
const breaks = ['Post|grad|u|ate', 'lique|fac|tion', 've|loc|i|ty', 'pro|files', 'Along|side', 'sys|tem|at|ic', 'im|prove|ment', 'com|par|ing', 're|in|forced', 'con|ven|tion|al', 'em|bank|ments', 'ag|gre|gate', 'mod|el|ling', 'ex|ca|va|tions', 'Mad|habdi', 'earth|quake', 'struc|tures'];
const soften = (t: string) => breaks.reduce((s, b) => s.replace(new RegExp(`\\b${b.replaceAll('|', '')}\\b`, 'g'), b.replaceAll('|', '\u00ad')), t);
export const aboutMe = { lead: about.lead, body: about.body.map(soften) };

// Path: a real sequence, in date order. "Now" is drawn before the first step marked as future.
export const path = load('site/path.json', pathJson, z.object({
  steps: z.array(z.object({ date: text, text: text, link: link, future: z.boolean().optional() })).min(2),
})).steps.map((s) => {
  checkLink('site/path.json', s.link, slugs);
  return { d: s.date, t: s.text, href: s.link, future: s.future };
}).sort((a, b) => Number(!!a.future) - Number(!!b.future)); // a new past step may be added below the future ones
