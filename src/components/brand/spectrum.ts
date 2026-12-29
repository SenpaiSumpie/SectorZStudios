// The 21 colour steps sampled from the Sector Z Studios logo, left to right.
export const spectrum = [
  '#fa02fc', '#c502fd', '#7e08fc', '#1319fd', '#0072fc', '#01c7fc', '#01eafc',
  '#00f8fc', '#02f8d1', '#03f28a', '#04ef22', '#72f703', '#d9f903', '#fdf203',
  '#fde002', '#fdb804', '#fc7216', '#fc222e', '#fc079f', '#fc02db', '#fc02fc',
];

// Each page is tuned to its own part of the spectrum. Give a new game its own band here.
export const bands = {
  studio: { from: 4, to: 7, accent: '#01c7fc' },
  support: { from: 9, to: 12, accent: '#72f703' },
  reverie: { from: 16, to: 19, accent: '#ff4a3d' },
} as const;
export type Band = keyof typeof bands;
