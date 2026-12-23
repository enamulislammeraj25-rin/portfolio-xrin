// Project text is taken from the approved CV and the verified text of the previous site.
// No results, metrics or affiliations beyond those sources.

export type Fig = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  pdf?: string;
  pdfKB?: number;
};

export type Block = {
  heading: string;
  tag?: string;
  body?: string[];
  points?: string[];
  figs?: Fig[];
  charts?: 'pile';
};

export type Cover = { src: string; w: number; h: number; alt: string };

export type Project = {
  slug: string;
  cat: 'field' | 'lab' | 'numerical' | 'review';
  cover: Cover;
  // Drawn background behind the whole project page: /img/bg/<name>.webp and <name>-sm.webp
  backdrop?: string;
  title: string;
  kind: string;
  group: string;
  area: string;
  supervisor?: string;
  keyOutput: string;
  scope: string;
  tags: string[];
  status: string;
  period: string;
  summary: string;
  featured?: boolean;
  role: string;
  context: string[];
  methods: string[];
  evidence?: Fig[];
  evidenceNote?: string;
  blocks?: Block[];
  publication: string;
  outputs: { label: string; href?: string }[];
};

const all: Project[] = [
  {
    slug: 'dmdp-liquefaction',
    cat: 'numerical',
    cover: { src: '/img/research/dmdp-inset.webp', w: 635, h: 800, alt: 'Map of Bangladesh with the DMDP area around Dhaka marked at true size, and an enlarged view of the DMDP area coloured by ground elevation from SRTM data, from low (green) to high (red), with the main rivers in blue.' },
    group: 'Research and manuscripts',
    area: 'Earthquake-induced ground failure',
    supervisor: 'Prof. Dr. Mehedi Ahmed Ansary',
    keyOutput: 'M.Sc. thesis (expected February 2027) and a journal manuscript in preparation.',
    scope: 'Regional study of the 1,530 km² DMDP area around Dhaka, in Pleistocene and Holocene deposits, using about 400 downhole Vs profiles with SPT and borehole data.',
    tags: ['Vs profiles', 'Monte Carlo', 'Bayesian', 'GIS'],
    title: 'Vs-based liquefaction assessment of the DMDP area',
    kind: 'M.Sc. thesis',
    status: 'Ongoing',
    period: 'May 2025 – Feb 2027 (expected)',
    featured: true,
    summary:
      'Deterministic, probabilistic and manifestation-based assessment using about 400 downhole Vs profiles across 1,530 km².',
    role: 'M.Sc. thesis researcher, BUET.',
    context: [
      'The thesis applies shear-wave-velocity-based liquefaction procedures to a regional dataset of approximately 400 downhole Vs profiles, with associated SPT and geotechnical borehole data.',
      'The profiles span Pleistocene and Holocene deposits across the 1,530 km² DMDP area around Dhaka.',
    ],
    methods: [
      'Liquefaction susceptibility screening.',
      'Deterministic triggering with the Andrus–Stokoe and Kayen et al. (2013) procedures.',
      'A Monte Carlo framework (Python) for uncertainty analysis, compared with the Kayen probabilistic model and Juang Bayesian mapping.',
      'Manifestation indices: LPI, LPIish and LSN.',
      'GIS-based regional mapping of liquefaction potential and manifestation severity (ArcGIS Pro).',
    ],
    evidenceNote:
      'Results are not shown while the thesis is in progress. The borehole and Vs dataset is not public.',
    publication: 'Manuscript in preparation (Meraj & Ansary).',
    outputs: [
      { label: 'M.Sc. thesis, expected February 2027' },
      { label: 'Journal manuscript in preparation' },
    ],
  },
  {
    slug: 'hvdm-review',
    cat: 'review',
    cover: { src: '/img/covers/hvdm-render.webp', w: 1200, h: 675, alt: '3D render of a soft-ground site with rows of vacuum pipes, tamping craters and a crane holding a tamper.' },
    backdrop: 'flow-hvdm',
    group: 'Research and manuscripts',
    area: 'Soft-soil improvement',
    keyOutput: 'Journal manuscript, Innovative Infrastructure Solutions (Springer), under peer review.',
    scope: 'Limited to the 69 eligible studies screened from 860 records on vacuum-based improvement of soft soils.',
    tags: ['PRISMA', 'Soft soil', 'Vacuum methods'],
    title: 'HVDM and vacuum-based soft soil improvement, systematic review',
    kind: 'Journal manuscript',
    status: 'Under peer review',
    period: 'Submitted Oct 2026',
    featured: true,
    summary: 'PRISMA-guided review of 69 eligible studies from 860 records, with emphasis on the High Vacuum Densification Method (HVDM).',
    role: 'Co-author. Contributed to the PRISMA-guided systematic review and to manuscript drafting.',
    context: [
      'The review synthesises 69 eligible studies, screened from 860 records, on vacuum-based improvement of soft soils.',
      'It compares treatment mechanisms, geotechnical performance, field applicability and research gaps, with emphasis on HVDM, and proposes a method-selection framework.',
    ],
    methods: [
      'PRISMA-guided identification, screening and eligibility assessment.',
      'Comparison of treatment mechanisms and geotechnical performance across methods.',
      'Assessment of field applicability and research gaps.',
      'Method-selection framework, with emphasis on HVDM.',
    ],
    evidenceNote: 'Figures and text will be linked after publication.',
    publication:
      'Mottaqi, A., Meraj, M. E. I. B., & Ansary, M. A. Vacuum-based soft soil improvement: A PRISMA-guided systematic review with special emphasis on the High Vacuum Densification Method (HVDM). Innovative Infrastructure Solutions (Springer). Submitted October 2026; under peer review.',
    outputs: [{ label: 'Journal manuscript under peer review' }],
  },
  {
    slug: 'madhabdi-reconnaissance',
    cat: 'field',
    cover: { src: '/img/work/madhabdi-team-masonry.webp', w: 800, h: 800, alt: 'Survey team beside a collapsed masonry wall after the Madhabdi earthquake.' },
    group: 'Field and laboratory',
    area: 'Post-earthquake reconnaissance',
    keyOutput: 'ATC-20 rapid safety evaluations of more than 50 structures.',
    scope: 'Rapid ATC-20 safety evaluations in Narsingdi and Narayanganj after the 21 November 2025 earthquake.',
    tags: ['ATC-20', 'Damage survey', 'Earthquake'],
    title: 'Madhabdi earthquake reconnaissance',
    kind: 'Field survey',
    status: 'Completed',
    period: 'Nov 2025',
    featured: true,
    summary: 'ATC-20 rapid safety evaluations of more than 50 structures in Narsingdi and Narayanganj after the 21 November 2025 earthquake.',
    role: 'Member of the BUET research team that responded to the 21 November 2025 Madhabdi earthquake.',
    context: [
      'Post-earthquake reconnaissance in Narsingdi and Narayanganj after the 21 November 2025 Madhabdi earthquake.',
    ],
    methods: [
      'ATC-20 rapid safety evaluation of more than 50 structures, through exterior and interior inspections.',
      'Recorded construction type, structural damage and hazards, and the applicable ATC-20 safety category.',
      'Recorded GPS location, occupancy and available foundation information.',
    ],
    evidence: [
      {
        src: '/img/work/madhabdi-team-college.webp', w: 800, h: 600,
        alt: 'Five members of the reconnaissance team standing in front of a college administration building.',
        caption: 'Reconnaissance team at Palash Residential Model College, Palash, Narsingdi.',
      },
      {
        src: '/img/work/madhabdi-team-masonry.webp', w: 800, h: 800,
        alt: 'Reconnaissance team standing beside the rubble of a collapsed masonry building.',
        caption: 'With the reconnaissance team at a collapsed masonry building.',
      },
      {
        src: '/img/work/crack.webp', w: 675, h: 900,
        alt: 'Interior masonry wall with diagonal and stepped cracks.',
        caption: 'Interior wall with diagonal and stepped cracking.',
      },
      {
        src: '/img/work/crack2.webp', w: 800, h: 448,
        alt: 'Classroom wall with a long horizontal crack and patches of delaminated plaster.',
        caption: 'Classroom wall with a horizontal crack and plaster delamination.',
      },
    ],
    evidenceNote: 'Building-level survey records (locations, occupancy) are not published here.',
    publication: 'Field reconnaissance; no publication listed.',
    outputs: [{ label: 'ATC-20 evaluations of more than 50 structures' }],
  },
  {
    slug: 'plaxis-modelling',
    cat: 'numerical',
    cover: { src: '/img/covers/plaxis-deformed.webp', w: 970, h: 522, alt: 'PLAXIS 2D deformed mesh of a strutted diaphragm-wall excavation.' },
    group: 'Numerical practice',
    area: 'Computational geotechnics',
    keyOutput: 'Two sets of six model figures, each with a PDF.',
    scope: 'Replications of published cases and a software tutorial, done for learning and verification. Not original research.',
    tags: ['PLAXIS 2D/3D', 'Mohr–Coulomb', 'Consolidation'],
    title: 'Numerical modelling in PLAXIS 2D and 3D',
    kind: 'Numerical',
    status: 'Self-directed',
    period: '',
    featured: true,
    summary: 'Replications of published deep excavation, tunnelling and embankment cases, with key outputs compared against reported results.',
    role: 'Self-directed. Models built from data reported in the source papers and tutorials.',
    context: [
      'Self-directed PLAXIS 2D and 3D studies based on published papers, with key model outputs compared with the reported results.',
      'These are replications for learning and verification. They are not presented as original research.',
    ],
    methods: [
      'Staged excavation, groundwater drawdown and structural support modelling.',
      'Coupled consolidation, drainage and strength-reduction (safety) analysis.',
      'Comparison of wall deflection, settlement and pore-pressure outputs with published results.',
    ],
    blocks: [
      {
        heading: 'Sukhumvit MRT Station deep excavation, Bangkok',
        tag: 'PLAXIS 2D · Mohr–Coulomb',
        body: [
          'Reproduction of the published Sukhumvit MRT Station deep excavation case using the Mohr–Coulomb soil model. The model was built from the case data reported in the original paper: soil stratigraphy, diaphragm wall, support system, staged top-down excavation and groundwater drawdown.',
          'The focus was horizontal wall deflection as excavation progressed. The calculated response was compared with the published numerical results and field inclinometer measurements. The work also noted the practical limitations of the Mohr–Coulomb model for deep excavation analysis.',
        ],
        figs: [
          { src: '/img/work/geometry.webp', w: 776, h: 1000, alt: 'PLAXIS 2D model geometry showing soil layers, diaphragm wall and struts.', caption: 'Model geometry and soil stratigraphy', pdf: '/files/sukhumvit-excavation/01-geometry-stratigraphy.pdf', pdfKB: 613 },
          { src: '/img/work/mesh.webp', w: 1132, h: 608, alt: 'Finite-element mesh with refinement near the excavation.', caption: 'Finite-element mesh and local refinement', pdf: '/files/sukhumvit-excavation/02-mesh-refinement.pdf', pdfKB: 365 },
          { src: '/img/work/drawdown.webp', w: 853, h: 652, alt: 'Groundwater drawdown and initial pore-pressure condition.', caption: 'Groundwater drawdown and initial pore pressure', pdf: '/files/sukhumvit-excavation/03-groundwater-drawdown.pdf', pdfKB: 1207 },
          { src: '/img/work/deflection.webp', w: 1282, h: 945, alt: 'Plot of diaphragm-wall horizontal deflection with depth for successive excavation stages.', caption: 'Wall deflection through excavation stages', pdf: '/files/sukhumvit-excavation/04-wall-deflection.pdf', pdfKB: 219 },
          { src: '/img/work/deformed.webp', w: 1316, h: 1031, alt: 'Deformed mesh at the final excavation stage.', caption: 'Deformed mesh at final excavation stage', pdf: '/files/sukhumvit-excavation/05-deformed-mesh.pdf', pdfKB: 496 },
          { src: '/img/work/axial.webp', w: 1344, h: 1034, alt: 'Axial force distribution in the wall at the final excavation stage.', caption: 'Structural axial forces at final stage', pdf: '/files/sukhumvit-excavation/06-axial-forces.pdf', pdfKB: 245 },
        ],
      },
      {
        heading: 'Other published cases',
        tag: 'PLAXIS 2D/3D',
        points: [
          'Deep excavations in central Hanoi and Ho Chi Minh City: diaphragm-wall deflection and ground-surface settlement; adjacent-building settlement for the Ho Chi Minh City case.',
          'Greenfield TBM tunnelling in layered soil: surface-settlement profile above the tunnel, compared with the published study.',
          'DCM-column-supported embankment with a fibre-reinforced load-transfer platform: settlement, lateral displacement and stress transfer.',
          'Staged road-embankment and PVD-assisted consolidation models.',
        ],
        body: ['Figures for these cases are not yet posted.'],
      },
      {
        heading: 'Road embankment on soft soil, tutorial benchmark',
        tag: 'PLAXIS 3D · Bentley Tutorial 6',
        body: [
          'Replication of the Bentley PLAXIS 3D Tutorial 6 road-embankment benchmark: staged construction, consolidation, drainage effects, excess pore-pressure development and dissipation, and strength-reduction safety analysis. Outputs were checked against the tutorial reference behaviour.',
          'This is a tutorial benchmark used to practise model set-up and verification. It is not original research.',
        ],
        figs: [
          { src: '/img/work/p3d-pexcess-contours.webp', w: 1400, h: 971, alt: 'Contour plot of excess pore pressure during embankment construction.', caption: 'Excess pore pressure contours during construction', pdf: '/files/plaxis3d-embankment/01-pexcess-contours.pdf', pdfKB: 275 },
          { src: '/img/work/p3d-pexcess-distribution.webp', w: 1400, h: 971, alt: 'Distribution of excess pore pressure beneath the embankment.', caption: 'Excess pore pressure distribution', pdf: '/files/plaxis3d-embankment/02-pexcess-distribution.pdf', pdfKB: 473 },
          { src: '/img/work/p3d-pexcess-time.webp', w: 1400, h: 938, alt: 'Plot of excess pore pressure against time during construction.', caption: 'Excess pore pressure over time', pdf: '/files/plaxis3d-embankment/03-pexcess-time.pdf', pdfKB: 143 },
          { src: '/img/work/p3d-pexcess-case2.webp', w: 1400, h: 971, alt: 'Excess pore pressure results for the second case.', caption: 'Excess pore pressure, case 2', pdf: '/files/plaxis3d-embankment/04-pexcess-case2.pdf', pdfKB: 443 },
          { src: '/img/work/p3d-drains-comparison.webp', w: 1400, h: 1035, alt: 'Comparison of pore-pressure dissipation with and without drains.', caption: 'Dissipation with and without drains', pdf: '/files/plaxis3d-embankment/05-drains-comparison.pdf', pdfKB: 149 },
          { src: '/img/work/p3d-msf-displacement.webp', w: 1400, h: 1036, alt: 'Plot of the strength-reduction factor against displacement.', caption: 'Safety factor (ΣMsf) against displacement', pdf: '/files/plaxis3d-embankment/06-msf-displacement.pdf', pdfKB: 157 },
        ],
      },
    ],
    publication: 'Not published. Replications of published cases and a software tutorial.',
    outputs: [
      { label: 'Sukhumvit model: 6 figures with PDFs (above)' },
      { label: 'PLAXIS 3D tutorial: 6 figures with PDFs (above)' },
    ],
  },
  {
    slug: 'lca-embankment',
    cat: 'numerical',
    cover: { src: '/img/covers/lca-render.webp', w: 1200, h: 675, alt: '3D render of a road embankment cut open to show soil wrapped in layers of geotextile.' },
    group: 'Research and manuscripts',
    area: 'Sustainable ground engineering',
    keyOutput: 'Journal manuscript in preparation (Meraj & Ansary).',
    scope: 'One rural road section in Jamalpur–Gaibandha, Bangladesh, covering construction, transportation, erosion and reconstruction, and maintenance.',
    tags: ['openLCA', 'LCA', 'LCCA', 'Geotextile'],
    title: 'Life cycle and cost of reinforced vs conventional road embankments',
    kind: 'Research',
    status: 'In progress',
    period: '',
    summary: 'Comparative LCA and LCCA of a geotextile-reinforced wrapped-face embankment and a conventional 1:1 earthen slope, in openLCA.',
    role: 'Developing the analysis; first author of the manuscript in preparation (with Prof. Dr. Mehedi Ahmed Ansary).',
    context: [
      'A comparative life cycle assessment (LCA) and life cycle cost assessment (LCCA) of a geotextile-reinforced wrapped-face road embankment and a conventional 1:1 earthen slope, for a rural road in Jamalpur–Gaibandha, Bangladesh.',
    ],
    methods: [
      'openLCA with ecoinvent v3.12 and the EF 3.1 impact method.',
      'Construction and transportation stages.',
      'Water-induced erosion and reconstruction, and maintenance.',
      'Long-term cost and sensitivity analysis.',
    ],
    evidenceNote: 'Results are not shown while the work is in progress.',
    publication: 'Manuscript in preparation (Meraj & Ansary).',
    outputs: [{ label: 'Journal manuscript in preparation' }],
  },
  {
    slug: 'sand-tda',
    cat: 'lab',
    cover: { src: '/img/covers/tda-render.webp', w: 1200, h: 675, alt: '3D render of sand mixed with black tire chips in a brass direct shear box.' },
    group: 'Research and manuscripts',
    area: 'Recycled materials in soil',
    keyOutput: 'Laboratory dataset in progress, intended for journal publication.',
    scope: 'Direct shear and consolidation tests on sand–TDA mixtures. Consolidation testing is still running.',
    tags: ['Direct shear', 'Consolidation', 'TDA'],
    title: 'Sand gradation and TDA content in sand–TDA mixtures',
    kind: 'Laboratory',
    status: 'Ongoing',
    period: '',
    summary: 'Experimental study of how sand gradation and tire-derived aggregate content affect shear strength and compressibility.',
    role: 'Contributor: literature review, research-objective development, direct shear testing and ongoing consolidation testing.',
    context: [
      'An experimental study of the effects of sand gradation and tire-derived aggregate (TDA) content on the shear strength and compressibility of sand–TDA mixtures. Findings are intended for journal publication.',
    ],
    methods: ['Literature review and research-objective development.', 'Direct shear testing.', 'Consolidation testing (ongoing).'],
    evidenceNote: 'Results are not shown while testing is in progress.',
    publication: 'Intended for journal publication.',
    outputs: [{ label: 'Laboratory dataset (in progress)' }],
  },
  {
    slug: 'ert-survey',
    cat: 'field',
    cover: { src: '/img/work/ert-electrode-line.webp', w: 1280, h: 718, alt: 'Line of electrode stakes with orange cables across the BUET campus lawn.' },
    group: 'Field and laboratory',
    area: 'Geophysical site characterisation',
    keyOutput: 'Hands-on ERT field acquisition (assisted).',
    scope: 'Assisted with field acquisition only. Survey results are not part of this page.',
    tags: ['ERT', 'PASI system', 'Site characterisation'],
    title: 'Electrical resistivity tomography survey, BUET campus',
    kind: 'Field survey',
    status: 'Assisted',
    period: '',
    summary: 'Assisted electrode layout, cabling and data acquisition on a PASI ERT survey on the BUET campus.',
    role: 'Assisting team member: electrode layout, cabling and data acquisition.',
    context: [
      'An electrical resistivity tomography (ERT) field survey on the BUET campus, using a PASI resistivity and tomography system.',
    ],
    methods: [
      'Electrode line layout on site.',
      'Cabling through link boxes to the acquisition console.',
      'Data acquisition on the PASI console.',
    ],
    evidence: [
      { src: '/img/work/ert-console.webp', w: 1280, h: 718, alt: 'Kneeling at the open PASI acquisition console connected to batteries and cables on a lawn.', caption: 'At the PASI acquisition console during the survey.' },
      { src: '/img/work/ert-setup.webp', w: 1280, h: 718, alt: 'Open PASI equipment cases, batteries and cables laid out on grass.', caption: 'Field set-up: PASI cases, batteries and cabling.' },
      { src: '/img/work/ert-electrode-line.webp', w: 1280, h: 718, alt: 'A straight line of electrode stakes with orange cables across a campus lawn.', caption: 'Electrode line on the BUET campus lawn.' },
      { src: '/img/work/ert-electrodes-close.webp', w: 718, h: 1280, alt: 'Close view of electrode stakes and take-out cables in the grass.', caption: 'Electrode stakes and take-out cables.' },
      { src: '/img/work/ert-spread.webp', w: 1280, h: 722, alt: 'Overhead view of the console, link boxes and electrode cables.', caption: 'Instrument spread: console, link boxes and electrode cables.' },
      { src: '/img/work/ert-console-boxes.webp', w: 1280, h: 718, alt: 'PASI acquisition console with link boxes and batteries.', caption: 'PASI acquisition console and link boxes.' },
    ],
    evidenceNote: 'Survey results are not shown here.',
    publication: 'Field survey; no publication.',
    outputs: [{ label: 'Hands-on ERT acquisition experience (assisted)' }],
  },
  {
    slug: 'pile-sloping-ground',
    cat: 'lab',
    cover: { src: '/img/covers/pile-test-setup.webp', w: 590, h: 338, alt: 'Model pile test tank filled with sand and the lateral loading frame, from the ICACE 2024 paper.' },
    group: 'Field and laboratory',
    area: 'Laterally loaded piles',
    supervisor: 'Prof. Dr. Md. Abdul Alim',
    keyOutput: 'Conference paper at ICACE 2024 (presented online) and the B.Sc. thesis.',
    scope: 'Model-scale tests with 25 mm stainless-steel piles in cohesionless soil, L/D of 23 and 26, on level, 1V:6H and 1V:3H ground.',
    tags: ['Model tests', 'Lateral load', 'Sloping ground'],
    title: 'Lateral response of single piles on level and sloping ground',
    kind: 'B.Sc. thesis',
    status: 'ICACE 2024',
    period: '2023 – 2024',
    summary: 'Model-scale lateral load tests on 25 mm stainless-steel piles in cohesionless soil on level and sloping ground.',
    role: 'B.Sc. thesis, Geotechnical Engineering Laboratory, RUET.',
    context: [
      'Model-scale lateral load tests on 25 mm stainless-steel piles in cohesionless soil, under level, 1V:6H and 1V:3H ground conditions, with loading along and against the slope.',
    ],
    methods: [
      'Pile slenderness ratios L/D = 23 and 26.',
      'Ground surface: level, 1V:6H and 1V:3H.',
      'Lateral loading along and against the slope direction.',
    ],
    blocks: [
      {
        heading: 'Findings',
        points: [
          'The pile carried less lateral load on sloping ground than on level ground, and the loss grew as the slope got steeper.',
          'At 12.5 mm of movement, a pile pulled along the slope lost 13% of its level-ground capacity on the 1V:6H slope and 32% on the 1V:3H slope.',
          'Pulled against the slope, it lost 10% and 21%. Loading along the slope was the weaker direction on both slopes.',
          'The longer pile (L/D = 26) resisted more than the shorter one (L/D = 23).',
        ],
        charts: 'pile',
      },
    ],
    publication:
      'Meraj, M. E. I. B., Hridoy, K. H., & Alim, M. A. (2024). Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. Proceedings of the 7th International Conference on Advances in Civil Engineering (ICACE 2024), CUET, Chattogram, Bangladesh.',
    outputs: [
      { label: 'Full paper (PDF, 444 KB)', href: '/files/icace-2024/meraj-2024-icace-single-pile-sloping-ground.pdf' },
      { label: 'Presented online at ICACE 2024, CUET, 12–14 December 2024' },
      { label: 'Conference paper on ResearchGate', href: 'https://www.researchgate.net/publication/389965030_Behavior_of_single_pile_in_cohesionless_soil_on_horizontal_and_sloping_ground_surface_under_lateral_loading' },
      { label: 'B.Sc. thesis, RUET, 2024' },
    ],
  },
];

export const cats = [
  { id: 'field', label: 'Field' },
  { id: 'lab', label: 'Laboratory' },
  { id: 'numerical', label: 'Numerical and data' },
  { id: 'review', label: 'Review' },
] as const;

export const groups = ['Research and manuscripts', 'Field and laboratory', 'Numerical practice'];
export const projects: Project[] = groups.flatMap((g) => all.filter((p) => p.group === g));
export const featured = projects.filter((p) => p.featured);
export const indexOf = (slug: string) => projects.findIndex((p) => p.slug === slug);
export const pad = (i: number) => String(i + 1).padStart(2, '0');
