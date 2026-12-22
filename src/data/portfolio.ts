// Portfolio: every kind of work, research or not. Facts only from the approved CV, projects.ts and the previous site's data.
// `film` names the work's opening frame, public/img/portfolio/film-<name>.webp. `tone` is the light behind its section.
import { projects } from './projects';

// the same two figures, cut again from the originals at a higher resolution
const SHARPER: Record<string, Partial<Shot>> = {
  '/img/work/mesh.webp': { src: '/img/portfolio/fig-mesh.webp', w: 1600, h: 863 },
  '/img/work/drawdown.webp': { src: '/img/portfolio/fig-drawdown.webp', w: 1600, h: 1160 },
};
const evidence = (slug: string) => projects.find((p) => p.slug === slug)!.evidence as Shot[];
const figs = (n: number) => projects.find((p) => p.slug === 'plaxis-modelling')!.blocks!.filter((b) => b.figs)[n].figs!.map((f) => ({ ...f, ...SHARPER[f.src], fig: true })) as Shot[];

export type Shot = { src: string; w: number; h: number; alt: string; caption?: string; pdf?: string; fig?: boolean };
export type Work = {
  id: string; title: string; when?: string; where?: string; tools?: string; text: string;
  shots?: Shot[]; film?: string; short?: string; tab?: string; line?: string; links?: { label: string; href: string }[];
};
export type Kind = { id: string; label: string; nav: string; tone: string; intro?: string; works: Work[] };

const PAPER = '/files/icace-2024/meraj-2024-icace-single-pile-sloping-ground.pdf';

export const kinds: Kind[] = [
  {
    id: 'field', tone: 'copper', label: 'Field work', nav: 'Field',
    works: [
      {
        id: 'earthquake-survey', film: 'quake', line: 'More than 50 structures checked after the November 2025 earthquake.', short: 'Earthquake damage survey', tab: 'Earthquake',
        title: 'Building safety survey after the Madhabdi earthquake',
        when: 'November 2025', where: 'Narsingdi and Narayanganj', tools: 'ATC-20',
        text: 'Rapid safety evaluation of more than 50 structures, outside and inside, with the BUET team after the 21 November 2025 earthquake. Each record holds the construction type, damage and hazards, safety category and GPS location.',
        shots: [3, 2, 1, 0].map((i) => evidence('madhabdi-reconnaissance')[i]),
        links: [{ label: 'Read the project page', href: '/research/madhabdi-reconnaissance/' }],
      },
      {
        id: 'resistivity-survey', film: 'survey', line: 'At the control unit for a tomography line across the BUET campus.', short: 'Resistivity survey', tab: 'Resistivity',
        title: 'Electrical resistivity survey on the BUET campus',
        where: 'BUET, Dhaka', tools: 'PASI resistivity system',
        text: 'Assisted with electrode layout, cabling and data acquisition for a resistivity tomography line across the campus lawn.',
        shots: [2, 0, 1, 4, 5, 3].map((i) => evidence('ert-survey')[i]),
        links: [{ label: 'Read the project page', href: '/research/ert-survey/' }],
      },
      {
        id: 'water-supply', title: 'City water supply investigation, Rajshahi',
        where: 'Rajshahi City Corporation', tools: 'Undergraduate project, RUET',
        text: 'Investigation of the existing water supply system: the supply plants and how the network is used.',
      },
    ],
  },
  {
    id: 'laboratory', tone: 'sand', label: 'Laboratory', nav: 'Laboratory',
    works: [
      {
        id: 'pile-tests', film: 'pile', line: 'Piles pushed sideways in sand, on level and sloping ground.', short: 'Model pile load tests', tab: 'Pile tests',
        title: 'Lateral load tests on model piles',
        when: '2023 – 2024', where: 'Geotechnical Engineering Laboratory, RUET', tools: 'Model-scale test tank',
        text: 'Stainless-steel piles, 25 mm across, pushed sideways in sand, on level ground and on 1V:6H and 1V:3H slopes, with the load along and against the slope.',
        shots: [{ src: '/img/covers/pile-test-setup.webp', w: 590, h: 338, alt: 'Model pile test tank filled with sand, with the lateral loading frame and dead weights beside it.', caption: 'Test tank, dial gauge and loading arm, from the ICACE 2024 paper.' }],
        links: [{ label: 'Read the project page', href: '/research/pile-sloping-ground/' }],
      },
      {
        id: 'sand-tda', title: 'Sand mixed with tyre-derived aggregate',
        where: 'BUET', tools: 'Direct shear, consolidation',
        text: 'Direct shear tests, with consolidation tests still running, on how sand grading and tyre content change strength and compressibility.',
        links: [{ label: 'Project page', href: '/research/sand-tda/' }],
      },
    ],
  },
  {
    id: 'models', tone: 'dusk', label: 'Numerical models', nav: 'Models',
    intro: 'Self-directed. Published cases and one software tutorial, rebuilt in PLAXIS and compared with the reported results. They are practice and verification, not original research.',
    works: [
      {
        id: 'sukhumvit', film: 'mesh', line: 'A deep excavation in Bangkok, rebuilt stage by stage in PLAXIS 2D.', short: 'Metro station excavation', tab: 'Excavation',
        title: 'Sukhumvit metro station excavation, Bangkok',
        when: '2026', tools: 'PLAXIS 2D, Mohr–Coulomb',
        text: 'A top-down excavation modelled stage by stage, with its diaphragm wall, supports and groundwater drawdown. Wall movement was compared with the published analysis and field inclinometer readings.',
        shots: [1, 4, 3, 0, 2, 5].map((i) => figs(0)[i]),
        links: [{ label: 'Read the project page', href: '/research/plaxis-modelling/' }],
      },
      {
        id: 'embankment-3d', film: 'bulb', line: 'Water pressure building up under a new embankment, in PLAXIS 3D.', short: 'Road embankment in 3D', tab: 'Embankment',
        title: 'Road embankment on soft soil, in 3D',
        when: '2026', tools: 'PLAXIS 3D, Bentley Tutorial 6',
        text: 'Staged construction, build-up and release of water pressure with and without drains, and a strength-reduction safety check, compared with the tutorial results.',
        shots: [1, 0, 3, 2, 4, 5].map((i) => figs(1)[i]),
        links: [{ label: 'Read the project page', href: '/research/plaxis-modelling/' }],
      },
      { id: 'hanoi', title: 'Deep excavation, central Hanoi', tools: 'PLAXIS', text: 'Staged excavation: diaphragm wall deflection and ground surface settlement.' },
      { id: 'hcmc', title: 'Deep excavation, Ho Chi Minh City', tools: 'PLAXIS', text: 'Wall deflection and ground settlement, and the settlement of the building next door.' },
      { id: 'tbm', title: 'Bored tunnel in layered soil', tools: 'PLAXIS', text: 'Surface settlement above a greenfield TBM tunnel.' },
      { id: 'dcm', title: 'Embankment on DCM columns', tools: 'PLAXIS', text: 'Settlement, lateral displacement and stress transfer under a fibre-reinforced platform.' },
      { id: 'pvd', title: 'Embankment with vertical drains', tools: 'PLAXIS', text: 'Staged road embankment with drain-assisted consolidation.' },
    ],
  },
  {
    id: 'maps', tone: 'ember', label: 'Maps and data', nav: 'Maps and data',
    works: [
      {
        id: 'dhaka-map', film: 'map', line: 'The ground under the thesis study area, by elevation.', short: 'Greater Dhaka ground map', tab: 'Dhaka map',
        title: 'Ground of the greater Dhaka area',
        when: 'In progress', where: 'DMDP area, 1,530 km²', tools: 'ArcGIS Pro',
        text: 'Regional mapping of liquefaction potential from about 400 shear-wave velocity profiles, for the M.Sc. thesis. The mapping is still in progress, so this picture shows the study area by ground elevation. It is not a hazard result.',
        shots: [{ src: '/img/research/dmdp-elevation.webp', w: 654, h: 948, alt: 'Map of the DMDP area around Dhaka coloured by ground elevation, from low (green) to high (red).', caption: 'Study area coloured by SRTM ground elevation, low (green) to high (red).' }],
        links: [{ label: 'Read the project page', href: '/research/dmdp-liquefaction/' }],
      },
      { id: 'monte-carlo', title: 'Monte Carlo simulation', tools: 'Python', text: 'Uncertainty analysis for the liquefaction assessment. In development.', links: [{ label: 'Project page', href: '/research/dmdp-liquefaction/' }] },
      { id: 'lca', title: 'Life cycle model of a rural road embankment', tools: 'openLCA', where: 'Jamalpur–Gaibandha', text: 'Carbon and cost of a geotextile-reinforced embankment against a plain earthen slope. In progress.', links: [{ label: 'Project page', href: '/research/lca-embankment/' }] },
    ],
  },
  {
    id: 'writing', tone: 'ivory', label: 'Writing and talks', nav: 'Writing',
    works: [
      {
        id: 'icace', film: 'paper', line: 'Published in the proceedings and presented online.', short: 'Conference paper and talk', tab: 'Paper and talk',
        title: 'Conference paper and online talk, ICACE 2024',
        when: 'December 2024', where: 'CUET, Chattogram', tools: 'K. H. Hridoy and M. A. Alim',
        text: 'Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. Published in the proceedings and presented online.',
        shots: [{ src: '/img/portfolio/icace-paper.webp', w: 861, h: 570, alt: 'Title, authors and abstract of the ICACE 2024 paper.', caption: 'Title and abstract of the paper.', pdf: PAPER, fig: true }],
        links: [{ label: 'Read the project page', href: '/research/pile-sloping-ground/' }],
      },
      {
        id: 'hvdm', title: 'Systematic review of vacuum-based soil improvement', tools: 'PRISMA, 69 studies from 860 records',
        text: 'Contributed to the review and to manuscript drafting. Under peer review.',
        links: [{ label: 'Project page', href: '/research/hvdm-review/' }],
      },
    ],
  },
];

// order of the opening
const ORDER = ['survey', 'mesh', 'quake', 'map', 'pile', 'bulb', 'paper'];
export const films = ORDER.map((f) => {
  const k = kinds.find((k) => k.works.some((w) => w.film === f))!;
  return { ...k.works.find((w) => w.film === f)!, kind: k.label };
});
