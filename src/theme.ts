const color = {
  black: '#000000',
  white: '#ffffff',
  grey: '#5f5f5c',
  silver: '#c5c5c5',
  floralWhite: '#fdfdfd',
  lightBlack: '#424242',
  lightGrey: '#d3d3d3',
  raisinBlack: '#0f0d0c',
  schoolBusYellow: '#fbd90c',
  successGreen: '#07bc0c',
  darkShadow: 'rgba(255, 255, 255, 0.1)',
  lightShadow: 'rgba(0, 0, 0, 0.2)',
  lighterShadow: 'rgba(0, 0, 0, 0.1)',
};

const sharedTokens = {
  highlight: color.schoolBusYellow,
  accent: color.schoolBusYellow,
  accentContrast: color.black,
  focusRing: color.schoolBusYellow,
  radiusSm: '6px',
  radiusMd: '10px',
  radiusLg: '16px',
  radiusPill: '999px',
  maxWidth: '46rem',
  colors: {
    ...color,
  },
};

const lightTheme = {
  ...sharedTokens,
  body: color.floralWhite,
  surface: color.white,
  surfaceMuted: '#f4f3f0',
  border: '#e6e4df',
  text: '#31302e',
  muted: '#6d6f88',
  secondaryText: '#5f5f5c',
  lightGreyShadow: color.lightGrey,
  cardBgColor: color.white,
  cardShadow: color.lighterShadow,
  commentBgColor: color.white,
  textHover: color.black,
  boxShadow: color.lightShadow,
  codeBg: color.lighterShadow,
  shadowSm: '0 1px 2px rgba(0, 0, 0, 0.06)',
  shadowMd: '0 8px 24px rgba(0, 0, 0, 0.08)',
  headerBg: 'rgba(253, 253, 253, 0.8)',
};

const darkTheme = {
  ...sharedTokens,
  body: color.raisinBlack,
  surface: '#161616',
  surfaceMuted: '#1e1d1c',
  border: '#2c2b2a',
  text: '#dadfe7',
  muted: '#9a9da6',
  secondaryText: '#b8bcc4',
  lightGreyShadow: color.lightGrey,
  cardBgColor: '#161616',
  cardShadow: color.lighterShadow,
  commentBgColor: '#161616',
  textHover: color.raisinBlack,
  boxShadow: color.darkShadow,
  codeBg: color.darkShadow,
  shadowSm: '0 1px 2px rgba(0, 0, 0, 0.4)',
  shadowMd: '0 8px 24px rgba(0, 0, 0, 0.5)',
  headerBg: 'rgba(15, 13, 12, 0.8)',
};

export { lightTheme, darkTheme };
export type ThemeType = typeof lightTheme | typeof darkTheme;
