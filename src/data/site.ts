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
  { label: 'Research', href: '/#research' },
  { label: 'Publications', href: '/#publications' },
  { label: 'Portfolio', href: '/portfolio/' },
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
    note: 'Coursework: Soil Mechanics I and II, Earthquake Engineering, Reinforced Earth, Constitutive Modeling in Soil Mechanics, Earth Dams and Stability of Slopes.',
    href: '/portfolio/dmdp-liquefaction/',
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
    href: '/portfolio/pile-sloping-ground/',
  },
];

export const publications = [
  {
    group: 'Under peer review',
    items: [
      {
        text: 'Mottaqi, A., <b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Vacuum-based soft soil improvement: A PRISMA-guided systematic review with special emphasis on the High Vacuum Densification Method (HVDM). <i>Innovative Infrastructure Solutions</i> (Springer). Submitted October 2026.',
        href: '/portfolio/hvdm-review/',
      },
    ],
  },
  {
    group: 'Conference proceedings',
    items: [
      {
        text: '<b>Meraj, M. E. I. B.</b>, Hridoy, K. H., & Alim, M. A. (2024). Behavior of single pile in cohesionless soil on horizontal and sloping ground surface under lateral loading. <i>Proceedings of the 7th International Conference on Advances in Civil Engineering (ICACE 2024)</i>, CUET, Chattogram, Bangladesh.',
        href: '/portfolio/pile-sloping-ground/',
      },
    ],
  },
  {
    group: 'In preparation',
    items: [
      {
        text: '<b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Regional liquefaction assessment of the DMDP area, Bangladesh, using shear wave velocity profiles: Deterministic, probabilistic, and manifestation-based approaches.',
        href: '/portfolio/dmdp-liquefaction/',
      },
      {
        text: '<b>Meraj, M. E. I. B.</b>, & Ansary, M. A. Comparative life cycle assessment and life cycle cost assessment of a geotextile-reinforced wrapped-face road embankment and a conventional earthen slope.',
        href: '/portfolio/lca-embankment/',
      },
    ],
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
