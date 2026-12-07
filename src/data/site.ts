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
  { label: 'Experience', href: '/#experience' },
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
    note: 'Coursework: Soil Mechanics I and II, Earthquake Engineering, Reinforced Earth, Constitutive Modeling in Soil Mechanics, Earth Dams and Stability of Slopes.',
    href: '/research/dmdp-liquefaction/',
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
    href: '/research/pile-sloping-ground/',
  },
];

const ICACE_PDF = '/files/icace-2024/meraj-2024-icace-single-pile-sloping-ground.pdf';
const ICACE_RG = 'https://www.researchgate.net/publication/389965030_Behavior_of_single_pile_in_cohesionless_soil_on_horizontal_and_sloping_ground_surface_under_lateral_loading';

export type Pub = { text: string; status: string; links: { label: string; href: string }[] };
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
  { d: 'Dec 2025', t: 'Started the BUET Postgraduate Fellowship.', href: '/#experience' },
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
  { t: 'Postgraduate Fellowship, BUET', y: '2025' },
  { t: 'Technical Education Scholarship, Bangladesh Technical Education Board', y: '2019 – 2022' },
  { t: 'Board Scholarship, Dhaka Education Board (SSC)', y: '2016' },
];

// About: not a biography. Three questions behind the work, each opening to its evidence, methods and the next question.
// `next` lines are drafts for Meraj to approve; they stay open questions, not a fixed PhD topic.
export type AboutQ = { id: string; q: string; evidence: { t: string; href: string }[]; methods: string; next: string };
export const about: { questions: AboutQ[] } = {
  questions: [
    {
      id: 'aq-liquefy',
      q: 'Where will soft ground in Dhaka liquefy in a strong earthquake, and how sure can a map be?',
      evidence: [
        { t: 'M.Sc. thesis: about 400 downhole Vs profiles across the 1,530 km² DMDP area.', href: '/research/dmdp-liquefaction/' },
        { t: 'Deterministic, probabilistic and Bayesian methods compared on the same data, with Monte Carlo uncertainty.', href: '/research/dmdp-liquefaction/' },
      ],
      methods: 'Downhole Vs profiles, GIS mapping in ArcGIS Pro, Monte Carlo simulation in Python, Bayesian assessment.',
      next: 'How should a liquefaction map show what it does not know, so that planners can still use it?',
    },
    {
      id: 'aq-field',
      q: 'What does the field show that a model misses?',
      evidence: [
        { t: 'ATC-20 rapid safety evaluations of more than 50 structures after the 21 November 2025 Madhabdi earthquake.', href: '/research/madhabdi-reconnaissance/' },
        { t: 'An electrical resistivity survey on the BUET campus, assisting with layout and data acquisition.', href: '/research/ert-survey/' },
        { t: 'PLAXIS 2D and 3D models of published excavation, tunnelling and embankment cases, checked against reported results.', href: '/research/plaxis-modelling/' },
      ],
      methods: 'ATC-20 rapid evaluation, ERT acquisition, PLAXIS 2D and 3D.',
      next: 'How can damage seen after an earthquake be used to test and calibrate numerical models?',
    },
    {
      id: 'aq-weak',
      q: 'Can weak ground be made safe at lower cost and carbon?',
      evidence: [
        { t: 'PRISMA-guided review of vacuum-based soft soil improvement: 860 records screened to 69 studies, under peer review.', href: '/research/hvdm-review/' },
        { t: 'Life cycle and cost comparison of a geotextile-reinforced and a conventional road embankment.', href: '/research/lca-embankment/' },
        { t: 'Direct shear tests on sand and tire-derived aggregate mixtures, with consolidation tests ongoing.', href: '/research/sand-tda/' },
      ],
      methods: 'Systematic review (PRISMA), openLCA with ecoinvent, direct shear and consolidation testing.',
      next: 'Which ground improvement choices cut cost and carbon without adding seismic risk?',
    },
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
  { d: 'Dec 2025', t: 'Started the BUET Postgraduate Fellowship', href: '/#experience' },
  { d: 'Oct 2026', t: 'Systematic review submitted for peer review', href: '/research/hvdm-review/' },
  { d: 'Feb 2027', t: 'M.Sc. thesis expected', href: '/research/dmdp-liquefaction/', future: true },
  { d: 'Next', t: 'A PhD position', href: '/#contact', future: true },
];
