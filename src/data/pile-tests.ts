// Load and displacement readings behind Figures 9 to 12 of the ICACE 2024 paper (L/D = 23),
// taken from the chart data in the paper's own Word file. Loads are in kg, displacements in mm.
export const load = [0.0, 0.72, 8.72, 16.72, 24.72, 32.72, 40.72, 48.72, 56.72, 64.72, 72.72, 80.72];
export const curves = [
  { id: 'level', label: 'Level ground', slope: 'level', dir: '', x: [0.0, 0.19, 1.11, 2.1, 3.22, 4.44, 5.62, 6.93, 8.34, 10.200000000000001, 11.620000000000001, 13.5] },
  { id: '6-against', label: '1V:6H, against the slope', slope: '6', dir: 'against', x: [0.0, 0.23, 1.25, 2.23, 3.46, 4.6000000000000005, 5.8, 7.5600000000000005, 9.540000000000001, 11.23, 13.59, 15.56] },
  { id: '6-along', label: '1V:6H, along the slope', slope: '6', dir: 'along', x: [0.0, 0.17, 1.56, 2.69, 3.85, 5.01, 6.45, 8.33, 10.03, 11.97, 14.36, 15.88] },
  { id: '3-against', label: '1V:3H, against the slope', slope: '3', dir: 'against', x: [0.0, 0.3, 1.75, 2.88, 4.5200000000000005, 5.7, 7.66, 9.9, 11.68, 13.790000000000001, 15.23, 17.25] },
  { id: '3-along', label: '1V:3H, along the slope', slope: '3', dir: 'along', x: [0.0, 0.35000000000000003, 1.86, 3.0300000000000002, 4.63, 5.99, 8.85, 10.950000000000001, 14.200000000000001, 16.89, 18.19, 19.86] },
];
// Capacity lost against level ground at 12.5 mm (half the pile diameter), as reported in the paper.
export const loss = [
  { slope: '6', dir: 'against', v: 10 },
  { slope: '6', dir: 'along', v: 13 },
  { slope: '3', dir: 'against', v: 21 },
  { slope: '3', dir: 'along', v: 32 },
];
