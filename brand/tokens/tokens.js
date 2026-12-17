// Fundwell brand tokens for React / JS.
// Use these instead of typing hex values. The names match the reference screens.
export const V = {
  // Primary
  blue: '#0043F2',        // Fundwell Blue — CTA, links, selected
  blueHover: '#0034BD',   // Fundwell Dark Blue — hover/pressed
  deep: '#4369CC',        // Deep Current — muted secondary blue
  morning: '#7FA1F8',     // Morning Drive — pale accent
  royal: '#180AFA',       // Royal Blue — gradient endpoint only

  // Blue washes
  blue300: '#B5C9FB',
  wash: '#EAF0FE',
  wash2: '#DCE7FD',
  panel: 'rgba(127,161,248,0.08)',

  // Ink
  navy: '#001428',                 // Dark Well — headings, body, values
  label: 'rgba(0,20,40,0.75)',     // eyebrow / field labels
  text2: 'rgba(0,20,40,0.72)',     // secondary UI text
  muted: 'rgba(0,20,40,0.50)',     // bounds, fine print
  darkBlue: '#012C59',             // callout copy

  // Surfaces
  white: '#FFFFFF',
  sunlit: '#F8F4F0',
  border: '#E6E6E6',
  borderStrong: '#D0D0D0',
  cardBorder: 'rgba(0,0,0,0.06)',
  disabled: '#C7CDD4',

  // Status
  green: '#24BC8F',
  greenBg: '#E6F7F1',
  error: '#C7402E',
  errorBg: '#FCF2F0',

  // Card-corner tags
  tagGreen: '#DEF5EC',    // Lowest Total Cost
  tagBlue: '#DDE7FE',     // Recommended Term
  tagPurple: '#ECE7FB',   // Lowest Monthly Equivalent

  // Fonts — never add a mono family
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif",

  // Elevation
  shadow: '0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)',
  shadowHover: '0 6px 24px rgba(0,20,40,0.10)'
};

export const RADIUS = { pill: 40, card: 8, panel: 12, badge: 14, toggle: 7, input: 8, inputSm: 4, tagCorner: '0 0 12px 0' };

export const TYPE = {
  h1:        { fontFamily: V.display, fontSize: 32, fontWeight: 500, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em' },
  heroAmt:   { fontFamily: V.display, fontSize: 60, fontWeight: 600, color: V.navy, lineHeight: 1, letterSpacing: '-0.02em' },
  cardTitle: { fontFamily: V.display, fontSize: 23, fontWeight: 500, color: V.navy, lineHeight: 1.15, letterSpacing: '-0.02em' },
  value:     { fontFamily: V.display, fontSize: 26, fontWeight: 600, color: V.navy },
  label:     { fontFamily: V.display, fontSize: 15, fontWeight: 500, color: V.label },
  tag:       { fontFamily: V.display, fontSize: 12.5, fontWeight: 500, color: V.navy, letterSpacing: 1, textTransform: 'uppercase' },
  body:      { fontFamily: V.body, fontSize: 15, fontWeight: 400, color: V.navy, lineHeight: 1.55 },
  callout:   { fontFamily: V.body, fontSize: 14, fontWeight: 400, color: V.darkBlue, lineHeight: 1.5 },
  button:    { fontFamily: V.body, fontSize: 16, fontWeight: 600 },
  fine:      { fontFamily: V.body, fontSize: 12, fontWeight: 400, color: V.muted, lineHeight: 1.5 }
};
