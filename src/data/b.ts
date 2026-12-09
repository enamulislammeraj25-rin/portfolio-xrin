// Design B presentation data. Every fact here comes from the CV or projects.ts.
export const plates: Record<string, { img?: { src: string; w: number; h: number; alt: string }; big?: string; small: string }> = {
  'dmdp-liquefaction': { big: '1,530 km²', small: 'DMDP area around Dhaka, studied through about 400 downhole shear-wave velocity profiles.' },
  'hvdm-review': { big: '69 studies', small: 'Eligible studies, screened from 860 records under PRISMA guidance.' },
  'madhabdi-reconnaissance': { img: { src: '/img/work/madhabdi-team-masonry.webp', w: 800, h: 800, alt: 'Reconnaissance team beside the rubble of a collapsed masonry building.' }, small: 'With the BUET reconnaissance team at a collapsed masonry building, November 2025.' },
  'plaxis-modelling': { img: { src: '/img/work/deflection.webp', w: 1282, h: 945, alt: 'Plot of diaphragm-wall deflection with depth for successive excavation stages.' }, small: 'Wall deflection through excavation stages, Sukhumvit MRT Station model in PLAXIS 2D.' },
  'pile-sloping-ground': { big: '1V:3H', small: 'The steepest slope tested. Lateral resistance fell most on this ground.' },
};
export const selected = ['dmdp-liquefaction', 'hvdm-review', 'madhabdi-reconnaissance', 'pile-sloping-ground', 'plaxis-modelling'];

export const statusKey = (s: string) => {
  const t = s.toLowerCase();
  if (t.includes('review')) return 'review';
  if (t.includes('ongoing') || t.includes('progress') || t.includes('preparation')) return 'ongoing';
  if (t.includes('complete') || t.includes('published') || t.includes('icace') || t.includes('presented')) return 'done';
  return 'other';
};
export const clean = (s: string) => s.replace(/­/g, '');
