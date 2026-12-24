// Source of truth: approved CV ("2P 5 EQ CV Final.docx").
export const person = {
  name: 'Md Enamul Islam Bhuiyan Meraj',
  short: 'M. E. I. B. Meraj',
  nameLines: ['Md Enamul Islam', 'Bhuiyan'],
  surname: 'Meraj',
  role: 'Postgraduate Fellow',
  dept: 'Department of Civil Engineering, BUET',
  location: 'Dhaka, Bangladesh',
  email: 'enamulislammeraj.25@gmail.com',
  emailInstitutional: '1024042232@ce.buet.ac.bd',
  cv: '/cv.pdf',
  description:
    'Md Enamul Islam Bhuiyan Meraj: M.Sc. researcher and Postgraduate Fellow in geotechnical earthquake engineering at BUET, Dhaka. Shear-wave-velocity-based liquefaction assessment, ground improvement and numerical modelling.',
};

export const links = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=3FnVQfEAAAAJ&hl=en' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0008-2293-0272' },
  { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Md-Enamul-Islam-Meraj' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/md-enamul-islam-bhuiyan-meraj/' },
];

export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Research', href: '/research/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Education', href: '/#education' },
  { label: 'Contact', href: '/#contact' },
];

export const interests = [
  'Geotechnical earthquake engineering',
  'Liquefaction hazard assessment and mitigation',
  'Seismic microzonation and geospatial analysis',
  'Probabilistic risk and reliability assessment',
  'Computational geotechnics and soil–structure interaction',
];

export const education = [
  {
    degree: 'M.Sc. Engg. (Civil & Geotechnical)',
    school: 'Bangladesh University of Engineering and Technology (BUET)',
    place: 'Dhaka',
    period: 'May 2025 – Feb 2027 (expected)',
    grade: 'CGPA 3.50 / 4.00',
    thesis:
      'Shear Wave Velocity Based Deterministic and Probabilistic Liquefaction Assessment of DMDP Area in Bangladesh',
    supervisor: 'Prof. Dr. Mehedi Ahmed Ansary',
    coursework: '18 credits; Soil Mechanics I and II, Earthquake Engineering, Reinforced Earth, Constitutive Modeling in Soil Mechanics, Earth Dams and Stability of Slopes.',
  },
  {
    degree: 'B.Sc. in Civil Engineering',
    school: 'Rajshahi University of Engineering and Technology (RUET)',
    place: 'Rajshahi',
    period: 'Feb 2019 – Apr 2024',
    grade: 'CGPA 3.63 / 4.00',
    thesis:
      'Behavior of Single Pile in Cohesionless Soil on Horizontal and Sloping Ground Surface under Lateral Loading',
    supervisor: 'Prof. Dr. Md. Abdul Alim',
    // total of the RUET B.Sc. in Civil Engineering, https://www.ce.ruet.ac.bd (checked Dec 2026)
    coursework: '161 credits',
  },
];

// School-level education. Results given by Meraj, 25 Dec 2026. PSC has none here: the 2010 exam was graded in divisions, GPA began in 2011.
export const schooling = [
  { level: 'Higher Secondary Certificate (HSC), Science', school: 'Dhaka College', period: '2016 – 2018', result: 'GPA 5.00 / 5.00' },
  { level: 'Secondary School Certificate (SSC), Science', school: "Motijheel Government Boys' High School", period: '2014 – 2016', result: 'GPA 5.00 / 5.00' },
  { level: 'Junior School Certificate (JSC)', school: "Motijheel Government Boys' High School", period: '2011 – 2013', result: 'GPA 5.00 / 5.00' },
  { level: 'Primary School Certificate (PSC)', school: 'Sehachar Government Primary School', period: '2010', result: '' },
];

export const icaceCite = {
  apa: 'Meraj, M. E. I. B., Hridoy, K. H., & Alim, M. A. (2024). Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. In Proceedings of the 7th International Conference on Advances in Civil Engineering (ICACE 2024), CUET, Chattogram, Bangladesh (Paper ID 194).',
  bibtex: `@inproceedings{meraj2024pile,
  author    = {Meraj, M. E. I. B. and Hridoy, K. H. and Alim, M. A.},
  title     = {Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading},
  booktitle = {Proceedings of the 7th International Conference on Advances in Civil Engineering (ICACE 2024)},
  address   = {Chattogram, Bangladesh},
  organization = {Chittagong University of Engineering and Technology (CUET)},
  year      = {2024},
  note      = {Paper ID 194}
}`,
};

const ICACE_PDF = '/files/icace-2024/meraj-2024-icace-single-pile-sloping-ground.pdf';
const ICACE_RG = 'https://www.researchgate.net/publication/389965030_Behavior_of_single_pile_in_cohesionless_soil_on_horizontal_and_sloping_ground_surface_under_lateral_loading';

export type Pub = { text: string; status: string; links: { label: string; href: string }[]; cite?: { apa: string; bibtex: string } };
export const publications: { group: string; home?: boolean; items: Pub[] }[] = [
  {
    group: 'Journal articles',
    home: true,
    items: [
      {
        text: 'Mottaqi, A., <b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Vacuum-based soft soil improvement: A PRISMA-guided systematic review with special emphasis on the High Vacuum Densification Method (HVDM). <i>Innovative Infrastructure Solutions</i> (Springer).',
        status: 'Under peer review · submitted Oct 2026',
        links: [{ label: 'Project', href: '/research/hvdm-review/' }],
      },
    ],
  },
  {
    group: 'Conference papers',
    home: true,
    items: [
      {
        text: '<b>Meraj, M. E. I. B.</b>, Hridoy, K. H., & Alim, M. A. (2024). Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. <i>Proceedings of the 7th International Conference on Advances in Civil Engineering (ICACE 2024)</i>, CUET, Chattogram, Bangladesh.',
        status: 'Published 2024 · presented online',
        cite: icaceCite,
        links: [
          { label: 'PDF', href: ICACE_PDF },
          { label: 'ResearchGate', href: ICACE_RG },
          { label: 'Project', href: '/research/pile-sloping-ground/' },
        ],
      },
    ],
  },
  {
    group: 'Manuscripts in preparation',
    home: true,
    items: [
      {
        text: '<b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Regional liquefaction assessment of the DMDP area, Bangladesh, using shear wave velocity profiles: Deterministic, probabilistic, and manifestation-based approaches.',
        status: 'In preparation',
        links: [{ label: 'Project', href: '/research/dmdp-liquefaction/' }],
      },
      {
        text: '<b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Comparative life cycle assessment and life cycle cost assessment of a geotextile-reinforced wrapped-face road embankment and a conventional earthen slope.',
        status: 'In preparation',
        links: [{ label: 'Project', href: '/research/lca-embankment/' }],
      },
    ],
  },
  {
    group: 'Theses',
    items: [
      {
        text: '<b>Meraj, M. E. I. B.</b> Shear Wave Velocity Based Deterministic and Probabilistic Liquefaction Assessment of DMDP Area in Bangladesh. M.Sc. Engg. thesis, Bangladesh University of Engineering and Technology. Supervisor: Prof. Dr. Mehedi Ahmed Ansary.',
        status: 'In progress · expected Feb 2027',
        links: [{ label: 'Project', href: '/research/dmdp-liquefaction/' }],
      },
      {
        text: '<b>Meraj, M. E. I. B.</b> (2024). Behavior of Single Pile in Cohesionless Soil on Horizontal and Sloping Ground Surface under Lateral Loading. B.Sc. thesis, Rajshahi University of Engineering and Technology. Supervisor: Prof. Dr. Md. Abdul Alim.',
        status: 'Completed 2024',
        links: [{ label: 'Project', href: '/research/pile-sloping-ground/' }],
      },
    ],
  },
  {
    group: 'Presentations',
    items: [
      {
        text: 'Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. 7th International Conference on Advances in Civil Engineering (ICACE 2024), CUET, Chattogram, Bangladesh, 12–14 December 2024.',
        status: 'Presented online',
        links: [{ label: 'PDF', href: ICACE_PDF }],
      },
    ],
  },
];

export const directions = [
  { id: 'ground-failure', t: 'Earthquake-induced ground failure', d: 'Liquefaction triggering and manifestation from in-situ data such as Vs and SPT profiles.', projects: ['dmdp-liquefaction', 'madhabdi-reconnaissance', 'ert-survey'] },
  { id: 'uncertainty', t: 'Uncertainty and reliability', d: 'Probabilistic and Bayesian treatment of geotechnical hazard, with Monte Carlo simulation.', projects: ['dmdp-liquefaction'] },
  { id: 'mapping', t: 'Regional hazard mapping', d: 'GIS-based mapping and seismic microzonation from regional borehole datasets.', projects: ['dmdp-liquefaction'] },
  { id: 'computational', t: 'Computational geotechnics', d: 'Finite-element analysis of excavations, piles, embankments and soil–structure interaction.', projects: ['plaxis-modelling', 'pile-sloping-ground'] },
  { id: 'sustainable', t: 'Sustainable ground engineering', d: 'Soft-soil improvement and life cycle assessment of geotechnical alternatives.', projects: ['hvdm-review', 'lca-embankment', 'sand-tda'] },
];

export const statement = 'Geotechnical research that connects field data, numerical models and probability to the hazards of soft, earthquake-prone ground.';
export const now = { label: 'Now', text: 'M.Sc. thesis on Vs-based liquefaction assessment of the DMDP area, BUET. Expected February 2027.', href: '/research/dmdp-liquefaction/' };

export const recent = [
  { d: 'Oct 2026', t: 'Systematic review on vacuum-based soft soil improvement submitted to Innovative Infrastructure Solutions.', href: '/research/hvdm-review/' },
  { d: 'Dec 2025', t: 'Started the BUET Postgraduate Fellowship.', href: '/#education' },
  { d: 'Nov 2025', t: 'Joined the BUET reconnaissance team after the Madhabdi earthquake.', href: '/research/madhabdi-reconnaissance/' },
  { d: 'Dec 2024', t: 'Presented the lateral pile paper online at ICACE 2024.', href: '/publications/' },
];

export const experience = [
  {
    role: 'Postgraduate Fellow',
    org: 'Department of Civil Engineering, BUET',
    period: '17 Dec 2025 – present',
    text: 'Merit-based BUET Postgraduate Fellowship. Research on Vs-based liquefaction assessment, life cycle assessment of road embankments, sand–TDA laboratory testing and a systematic review of vacuum-based soil improvement. Supervisor: Prof. Dr. Mehedi Ahmed Ansary.',
    href: '/research/',
  },
  {
    role: 'Reconnaissance team member',
    org: 'BUET post-earthquake reconnaissance',
    period: 'Nov 2025',
    text: 'ATC-20 rapid safety evaluations of more than 50 structures in Narsingdi and Narayanganj after the 21 November 2025 Madhabdi earthquake.',
    href: '/research/madhabdi-reconnaissance/',
  },
  {
    role: 'Undergraduate thesis researcher',
    org: 'Geotechnical Engineering Laboratory, RUET',
    period: '2023 – 2024',
    text: 'Model-scale lateral load tests on single piles on level and sloping ground. Supervisor: Prof. Dr. Md. Abdul Alim.',
    href: '/research/pile-sloping-ground/',
  },
];

export const skills = [
  { k: 'Software', v: 'PLAXIS 2D/3D, GeoStudio (SEEP/W), ArcGIS Pro, openLCA, AutoCAD' },
  { k: 'Laboratory and field', v: 'Index and engineering property tests, direct shear and consolidation testing, ERT acquisition (assisted), ATC-20 rapid safety evaluation' },
  { k: 'Programming', v: 'Python (Monte Carlo simulation)' },
];

export const awards = [
  { t: 'Postgraduate Fellowship', by: 'Bangladesh University of Engineering and Technology', y: '2025' },
  { t: 'Technical Education Scholarship', by: 'Bangladesh Technical Education Board', y: '2019 to 2022' },
  { t: 'Board Scholarship (SSC)', by: 'Dhaka Education Board', y: '2016' },
];

// Research background mosaic (home, after Path so far). Facts only from the CV and projects.ts.
export const grewTitle = 'From a model pile to a whole city';
export const grew = [
  { n: 'Lab scale', d: '2023–24, RUET', t: 'Lateral load tests on small model piles in sand, on level and on sloping ground.', href: '/research/pile-sloping-ground/' },
  { n: 'Building scale', d: 'Nov 2025', t: 'Rapid ATC-20 safety checks of more than 50 buildings after the Madhabdi earthquake.', href: '/research/madhabdi-reconnaissance/' },
  { n: 'City scale', d: 'M.Sc., 2025 –', t: 'Liquefaction map of Dhaka\u2019s 1,530 km\u00b2 DMDP area from about 400 shear-wave velocity profiles.', href: '/research/dmdp-liquefaction/' },
  { n: 'Across the field', d: 'Submitted Oct 2026', t: 'Systematic review of 69 studies on vacuum-based soft-soil improvement, now under peer review.', href: '/research/hvdm-review/' },
];
export const practice = {
  field: [
    { t: 'ATC-20 rapid safety evaluation of damaged buildings, Narsingdi and Narayanganj', href: '/research/madhabdi-reconnaissance/' },
    { t: 'Electrical resistivity tomography survey on the BUET campus (assisted)', href: '/research/ert-survey/' },
  ],
  lab: [
    { t: 'Model-scale lateral load tests on single piles', href: '/research/pile-sloping-ground/' },
    { t: 'Direct shear and consolidation tests on sand–TDA mixtures', href: '/research/sand-tda/' },
    { t: 'Index and engineering property tests', href: '' },
  ],
  numerical: {
    t: 'Published excavation, tunnelling and embankment cases rebuilt in PLAXIS and checked against reported results. Liquefaction hazard with Monte Carlo simulation and GIS. Embankment carbon and cost in openLCA.',
    href: '/research/plaxis-modelling/',
    tools: ['PLAXIS 2D/3D', 'GeoStudio SEEP/W', 'ArcGIS Pro', 'Python', 'openLCA', 'AutoCAD'],
  },
};

// About Me (text A, approved 7 Dec 2026). Typed on screen; the full text is always in the page for screen readers and no-JS.
export const aboutMe = {
  lead: 'Most of what we build rests on soil, and soil rarely behaves the way a drawing assumes. I study how it behaves, and how to make it behave better.',
  body: [
    'At BUET, where I am a Post\u00adgrad\u00adu\u00adate Fellow, my M.Sc. thesis maps lique\u00adfac\u00adtion across Dhaka\u2019s 1,530 km\u00b2 DMDP area from about 400 shear-wave ve\u00adloc\u00adi\u00adty pro\u00adfiles. Along\u00adside it, I have a sys\u00adtem\u00adat\u00adic review of vacuum-based soft-soil im\u00adprove\u00adment under peer review, and I am com\u00adpar\u00ading the carbon and cost of re\u00adin\u00adforced and con\u00adven\u00adtion\u00adal road em\u00adbank\u00adments, testing sand mixed with tire-derived ag\u00adgre\u00adgate, and mod\u00adel\u00adling ex\u00adca\u00adva\u00adtions in PLAXIS. After the 2025 Mad\u00adhabdi earth\u00adquake, I joined BUET\u2019s rapid safety checks on more than 50 struc\u00adtures.',
    'I am looking for a PhD position.',
  ],
};

// Path: a real sequence, in date order. `now` marks today's position between two steps.
export const path = [
  { d: 'Feb 2019', t: 'Began B.Sc. in Civil Engineering at RUET', href: '/#education' },
  { d: '2023–24', t: 'Lateral load tests on model piles, RUET geotechnical lab', href: '/research/pile-sloping-ground/' },
  { d: 'Apr 2024', t: 'Completed the B.Sc., CGPA 3.63', href: '/#education' },
  { d: 'Dec 2024', t: 'Presented the lateral pile paper online at ICACE 2024', href: '/publications/' },
  { d: 'May 2025', t: 'Began M.Sc. Engg. at BUET', href: '/research/dmdp-liquefaction/' },
  { d: 'Nov 2025', t: 'Madhabdi earthquake reconnaissance', href: '/research/madhabdi-reconnaissance/' },
  { d: 'Dec 2025', t: 'Started the BUET Postgraduate Fellowship', href: '/#education' },
  { d: 'Oct 2026', t: 'Systematic review submitted for peer review', href: '/research/hvdm-review/' },
  { d: 'Feb 2027', t: 'M.Sc. thesis expected', href: '/research/dmdp-liquefaction/', future: true },
  { d: 'Next', t: 'A PhD position', href: '/#contact', future: true },
];
