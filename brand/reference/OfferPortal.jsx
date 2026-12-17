const { useState, useMemo } = React;

/* ============================================================
   BRAND CONSTANTS
   ============================================================ */
const V = {
  // Primary
  blue: '#0043F2', // Fundwell Blue — primary CTA / accent
  blueHover: '#0034BD', // Fundwell Dark Blue — hover / pressed
  deep: '#4369CC', // Deep Current — muted secondary blue
  morning: '#7FA1F8', // Morning Drive — pale-blue accent
  royal: '#180AFA', // Royal Blue — gradient endpoint
  // washes (blue family)
  blue300: '#B5C9FB',
  wash: '#EAF0FE', // light blue surface
  wash2: '#DCE7FD', // slightly deeper blue surface
  // Ink + text
  navy: '#001428', // Dark Well — primary ink
  darkBlue: '#012C59', // secondary deep navy
  text2: 'rgba(0,20,40,0.72)',
  muted: 'rgba(0,20,40,0.50)',
  // Surfaces
  bg: '#FFFFFF', // page (White)
  sunlit: '#F8F4F0', // Sunlit — product-card surface
  white: '#FFFFFF',
  border: '#E6E6E6', // Light Gray
  borderStrong: '#D0D0D0',
  // Success
  green: '#24BC8F', // Green Velour
  greenBg: '#E6F7F1',
  greenBorder: '#BCE7D8',
  // Request / attention (gold)
  gold: '#8F6700', // fw-gold-700
  goldBg: '#FAF4E4',
  goldBorder: '#E9DBAE',
  champagne: '#F3E5AE',
  // Fonts
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif",
  mono: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  shadow: '0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)'
};

/* ============================================================
   ENGINE RULES (global, set once)
   ============================================================ */
const ENGINE = {
  minPts: 0.06, // 6 pts — global hard floor on commission
  targetAboveMin: 0.02 // shortest term sells 2 pts above the floor → 8 pts start
};

const FREQ = { daily: 21.67, weekly: 4.33, biweekly: 2.167, monthly: 1 };
const FREQ_LABEL = { daily: 'Daily', weekly: 'Weekly', biweekly: 'Bi-Weekly', monthly: 'Monthly' };
const FREQ_SHORT = { daily: 'day', weekly: 'wk', biweekly: '2 wks', monthly: 'mo' };

const SLIDER_FLOOR = 10000; // lenders won't fund below this
const TERM_FLOOR = 5; // shortest term ever quoted (months)

// Each offer = an approved funding line from a funder. Rate ramps up to maxTerm.
// minPts is GLOBAL (engine); each offer carries only its own maxPts.
const DEFAULT_OFFERS = [
{ id: 1, funder: 'Bitty Advance', amount: 50000, maxTerm: 6, buyRate: 1.20, maxPts: 0.12, freqOptions: ['daily', 'weekly'] },
{ id: 2, funder: 'Rapid Finance', amount: 50000, maxTerm: 10, buyRate: 1.22, maxPts: 0.14, freqOptions: ['daily', 'weekly'] },
{ id: 3, funder: 'Fundwell Capital', amount: 75000, maxTerm: 18, buyRate: 1.25, maxPts: 0.14, freqOptions: ['weekly'] }];


/* ============================================================
   MATH HELPERS
   ============================================================ */
const fmt0 = (n) => '$' + Math.round(n).toLocaleString('en-US');
const fmt2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const rate = (r) => Number(r).toFixed(2) + 'x';
const pts = (p) => (p * 100).toFixed(1) + ' pts';
const round5k = (n) => Math.round(n / 5000) * 5000;

// Rate ramps linearly across an offer's term range: shortest = buy + 8pts (cheapest),
// longest = buy + maxPts (most expensive). Longer term costs more.
function rampedSell(offer, term) {
  const startMargin = ENGINE.minPts + ENGINE.targetAboveMin;
  const endMargin = offer.maxPts;
  const lo = Math.min(startMargin, endMargin);
  const hi = Math.max(startMargin, endMargin);
  let margin;
  if (offer.maxTerm <= TERM_FLOOR) {margin = lo;} else
  {
    const t = Math.max(0, Math.min(1, (term - TERM_FLOOR) / (offer.maxTerm - TERM_FLOOR)));
    margin = lo + t * (hi - lo);
  }
  margin = Math.max(margin, ENGINE.minPts);
  return offer.buyRate + margin;
}

// Valid term steps: 1-mo steps below 12, 2-mo steps 12–24.
function termSteps(maxTerm) {
  const steps = [];
  for (let t = TERM_FLOOR; t <= Math.min(maxTerm, 11); t++) steps.push(t);
  for (let t = 12; t <= Math.min(maxTerm, 24); t += 2) steps.push(t);
  return steps;
}

// For a dollar amount, build one row per valid term, each at its CHEAPEST offer,
// then force strictly increasing distinct rates (2-decimal precision).
function buildTermRows(amount, offers) {
  const eligible = offers.filter((o) => o.amount >= amount);
  const pool = eligible.length ? eligible : [offers.reduce((a, b) => a.amount > b.amount ? a : b)];
  const allTerms = new Set();
  for (const o of pool) for (const t of termSteps(o.maxTerm)) allTerms.add(t);
  const sortedTerms = [...allTerms].sort((a, b) => a - b);

  const prelim = [];
  for (const term of sortedTerms) {
    const supporting = pool.filter((o) => term <= o.maxTerm);
    if (!supporting.length) continue;
    let best = supporting[0];
    let bestRate = rampedSell(best, term);
    for (const o of supporting) {
      const r = rampedSell(o, term);
      if (r < bestRate) {bestRate = r;best = o;}
    }
    prelim.push({ term, rawRate: bestRate, offer: best });
  }

  const STEP = 0.01;
  let prevRate = 0;
  const rows = [];
  for (const p of prelim) {
    let r = Math.round(p.rawRate * 100) / 100;
    const floorRate = p.offer.buyRate + ENGINE.minPts;
    if (r < floorRate) r = Math.ceil(floorRate * 100) / 100;
    if (r <= prevRate) r = +(prevRate + STEP).toFixed(2);
    prevRate = r;
    const best = p.offer;
    const payback = amount * r;
    const freqResults = {};
    for (const f of best.freqOptions) {
      const nPay = Math.round(p.term * FREQ[f]);
      freqResults[f] = { payment: payback / nPay, nPay };
    }
    rows.push({
      term: p.term, sellRate: r, buyRate: best.buyRate, margin: r - best.buyRate,
      offer: best, funder: best.funder, payback, cost: payback - amount,
      monthly: payback / p.term, freqResults, isPartial: amount < best.amount
    });
  }
  return rows;
}

/* ============================================================
   STYLES
   ============================================================ */
const S = {
  page: { minHeight: '100vh', background: V.bg, paddingBottom: 56 },
  shell: { maxWidth: 800, margin: '0 auto', padding: '0 20px' },

  // top bar
  topbar: { maxWidth: 800, margin: '0 auto', padding: '18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 },
  logoWrap: { display: 'flex', alignItems: 'center', gap: 10 },
  topActions: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },

  // generic pill buttons (brand: fully pill 40px)
  pill: { borderRadius: 40, padding: '10px 18px', fontSize: 14, fontWeight: 500, fontFamily: V.body, cursor: 'pointer', border: '1px solid transparent', display: 'inline-flex', alignItems: 'center', gap: 7, transition: 'background .2s ease, color .2s ease, transform .12s ease', whiteSpace: 'nowrap' },

  badge: { fontSize: 11.5, fontWeight: 600, letterSpacing: 0.2, padding: '5px 12px', borderRadius: 40, whiteSpace: 'nowrap', display: 'inline-flex', alignItems: 'center', gap: 6 },

  // cards (brand product card: sand surface, 8px radius)
  card: { background: V.sunlit, borderRadius: 8, border: `1px solid ${V.border}`, position: 'relative' },
  label: { fontSize: 14, color: 'rgba(0,20,40,0.75)', fontWeight: 500 },
  amountVal: { fontSize: 36, fontWeight: 600, fontFamily: V.mono, color: V.navy, lineHeight: 1.05, letterSpacing: '-0.01em' },
  detailVal: { fontSize: 20, fontWeight: 500, color: V.navy },

  // offer card (matches Fundwell card design)
  offerCard: { background: V.white, borderRadius: 8, border: '1px solid rgba(0,0,0,0.06)', boxShadow: V.shadow, padding: '40px 20px 20px', position: 'relative', fontFamily: V.display },
  panel: { background: 'rgba(127,161,248,0.08)', border: `1px solid ${V.border}`, borderRadius: 12, padding: '28px 32px' },
  iconChip: { width: 52, height: 52, borderRadius: 12, background: V.white, border: `1px solid ${V.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  whyBar: { background: V.sunlit, borderRadius: 8, padding: '16px 20px', marginTop: 18, fontSize: 14, color: V.darkBlue, lineHeight: 1.5, display: 'flex', gap: 12, alignItems: 'center' },
  catTitle: { fontFamily: V.display, fontSize: 23, fontWeight: 500, color: V.navy, lineHeight: 1.15, letterSpacing: '-0.02em' },

  // admin
  adminBox: { background: V.white, borderRadius: 8, border: `1px solid ${V.border}`, padding: 18, marginBottom: 20, boxShadow: V.shadow },
  th: { fontSize: 11, color: V.muted, fontWeight: 600, letterSpacing: 0.3, textAlign: 'left', padding: '8px 8px' },
  td: { fontSize: 13, color: V.navy, padding: '10px 8px', borderTop: `1px solid ${V.border}` },
  input: { fontSize: 13, padding: '8px 9px', borderRadius: 4, border: `1px solid ${V.border}`, background: V.white, color: V.navy, width: '100%', fontFamily: V.body },
  sectionTitle: { fontSize: 32, fontWeight: 500, fontFamily: V.display, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em' }
};

/* ============================================================
   ICONS — Lucide stroke set (brand substitution, no emoji)
   ============================================================ */
const ICONS = {
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/><path d="M18 12a2 2 0 0 0 0 4h3v-4Z"/>',
  'trending-down': '<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  'star': '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  'lightbulb': '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  'check-circle': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
  'link': '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
  'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'headphones': '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'pencil': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
  'sliders': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .962 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.962 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};

function Icon({ name, size = 18, color = 'currentColor', stroke = 2, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    style={{ flexShrink: 0, display: 'block', ...style }}
    dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />);

}

/* ============================================================
   SMALL SHARED PIECES
   ============================================================ */
function Logo() {
  return (
    <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <img src="assets/fundwell-logo-blue.svg" alt="Fundwell" style={{ height: 22, width: 'auto', display: 'block' }} />
    </a>);

}

/* Small colored category/status tag that floats at the card's top-left. */
function CardTag({ bg, fg, children }) {
  return (
    <span style={{ background: bg, color: fg, fontSize: 14, fontWeight: 600, letterSpacing: 0.2, padding: '7px 15px', borderRadius: 7, display: 'inline-flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap' }}>
      {children}
    </span>);

}

/* Fundwell brand check — green dashed ring + blue check */
function BrandCheck({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10.6" stroke="#24BC8F" strokeWidth="2" strokeDasharray="3.7 1.15" />
      <path d="M7.4 12.5l2.9 2.9L16.7 8.4" stroke="#0043F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>);

}

/* Star-in-circle icon (Fundwell blue) for the recommended term tag */
function StarIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0043F2" strokeWidth="1.8" style={{ display: 'block', flexShrink: 0 }}>
      <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z" />
      <path d="M12.8638 7.72209L13.7437 9.49644C13.8637 9.74344 14.1837 9.98035 14.4536 10.0257L16.0485 10.2929C17.0684 10.4643 17.3083 11.2103 16.5734 11.9462L15.3335 13.1964C15.1236 13.4081 15.0086 13.8164 15.0736 14.1087L15.4285 15.6562C15.7085 16.8812 15.0636 17.355 13.9887 16.7148L12.4939 15.8226C12.2239 15.6613 11.7789 15.6613 11.504 15.8226L10.0091 16.7148C8.93925 17.355 8.28932 16.8761 8.56929 15.6562L8.92425 14.1087C8.98925 13.8164 8.87426 13.4081 8.66428 13.1964L7.42442 11.9462C6.6945 11.2103 6.92947 10.4643 7.94936 10.2929L9.54419 10.0257C9.80916 9.98035 10.1291 9.74344 10.2491 9.49644L11.129 7.72209C11.609 6.7593 12.3889 6.7593 12.8638 7.72209Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>);

}

/* Offer summary panel — lender chip + name + amount + divider + detail grid.
   Shared by the cards view and the slider result. The white icon chip is
   RESERVED for the lender's logo + name (not the offer category). */
function SummaryPanel({ lenderName, amount, term, factorRate, freqOptions, eff, onFreq, pay }) {
  const initials = (lenderName || '').split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  const isFundwell = /fundwell/i.test(lenderName || '');
  return (
    <div style={S.panel}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={S.iconChip}>
            {isFundwell ?
            <img src="assets/fundwell-mark.svg" alt="" style={{ width: 30, height: 30, display: 'block' }} /> :
            <span style={{ fontFamily: V.display, fontWeight: 600, fontSize: 17, color: V.blue, letterSpacing: '-0.01em' }}>{initials}</span>}
          </span>
          <div style={S.catTitle}>{lenderName}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ ...S.label, marginBottom: 4 }}>Funding Amount</div>
          <div style={{ ...S.amountVal, fontFamily: "\"Early Sans Variable\"" }}>{fmt0(amount)}</div>
        </div>
      </div>

      <div style={{ height: 1, background: V.border, margin: '24px -32px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        <Detail label="Term Length" value={`${term} months`} />
        <Detail label="Factor Rate" value={rate(factorRate)} />
        <div>
          <div style={{ ...S.label, marginBottom: 9 }}>Payment Schedule</div>
          <FreqToggle options={freqOptions} value={eff} onChange={onFreq} />
        </div>
        <Detail label={`Est. ${FREQ_LABEL[eff]} Payment`} value={fmt2(pay)} />
      </div>
    </div>);

}

/* 4-column detail grid item */
function Detail({ label, value, color }) {
  return (
    <div>
      <div style={{ ...S.label, marginBottom: 7 }}>{label}</div>
      <div style={{ ...S.detailVal, color: color || S.detailVal.color }}>{value}</div>
    </div>);

}

/* payment-schedule toggle (Daily | Weekly …) or static text */
function FreqToggle({ options, value, onChange }) {
  if (options.length <= 1) {
    return <div style={S.detailVal}>{FREQ_LABEL[options[0]]}</div>;
  }
  return (
    <div style={{ display: 'flex', gap: 6, marginTop: -1 }}>
      {options.map((f) => {
        const active = f === value;
        return (
          <button
            key={f}
            onClick={() => onChange(f)}
            className={active ? undefined : 'fw-toggle'}
            style={{
              ...S.pill,
              padding: '4px 13px',
              fontSize: 14.5,
              borderRadius: 7,
              background: active ? V.blue : V.wash,
              color: active ? V.white : V.text2,
              border: `1px solid ${active ? V.blue : V.border}`
            }}>
            
            {FREQ_LABEL[f]}
          </button>);

      })}
    </div>);

}

/* ============================================================
   OFFER CARD + UNIFIED OFFER SCREEN
   ============================================================ */
/* ============================================================
   TERM LADDER (client) — one card per term, shortest → longest
   ============================================================ */
function TermCard({ row, amount, freq, onFreq, selected, tag, onSelect, onAccept, isAbove, canSubmit }) {
  const useFreq = row.freqResults[freq] ? freq : Object.keys(row.freqResults)[0];
  const sched = row.freqResults[useFreq];
  const txt = V.navy;

  return (
    <div className="fw-card" style={{ ...S.offerCard, padding: 18, position: 'relative', overflow: 'hidden' }}>
      {tag &&
      <span style={{ position: 'absolute', top: 0, left: 0, zIndex: 2, display: 'inline-flex', alignItems: 'center', gap: 7, background: tag.bg, color: tag.fg, fontFamily: V.display, fontWeight: 500, fontSize: 12.5, letterSpacing: 1, textTransform: 'uppercase', padding: '8px 16px', borderRadius: '0 0 12px 0' }}>{tag.icon && <StarIcon size={17} />}{tag.label}</span>
      }

      <div style={{ ...S.panel, paddingTop: tag ? 40 : 28 }}>
        {/* header row — uniform sizes, monthly payment centered */}
        <button onClick={onSelect} style={{ width: '100%', textAlign: 'left', background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'grid', gridTemplateColumns: 'auto 1fr 1fr auto', alignItems: 'center', columnGap: 28 }}>
          <div style={{ width: 62, height: 62, borderRadius: 14, background: V.white, border: `1px solid ${V.border}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, lineHeight: 1 }}>
            <span style={{ fontFamily: V.display, fontSize: 24, fontWeight: 600, color: V.blue }}>{row.term}</span>
            <span style={{ fontSize: 11, fontWeight: 500, color: V.blue, opacity: 0.85, marginTop: 3 }}>months</span>
          </div>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', justifySelf: 'center' }}>
            <div style={{ fontSize: 15, color: 'rgba(0,20,40,0.75)', marginBottom: 6 }}>Monthly Equivalent*</div>
            <div style={{ fontFamily: V.display, fontWeight: 600, color: txt, letterSpacing: '-0.01em', fontSize: 26 }}>{fmt0(row.monthly)}<span style={{ fontSize: 15, fontWeight: 500, color: V.muted }}>/mo</span></div>
          </div>
          <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-start', justifySelf: 'center' }}>
            <div style={{ fontSize: 15, color: 'rgba(0,20,40,0.75)', marginBottom: 6 }}>Factor Rate</div>
            <div style={{ fontFamily: V.display, fontSize: 26, fontWeight: 600, color: txt }}>{rate(row.sellRate)}</div>
          </div>
          <div style={{ width: 26, height: 26, borderRadius: '50%', border: `2px solid ${selected ? V.blue : V.borderStrong}`, background: selected ? V.blue : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {selected && <Icon name="check" size={15} color={V.white} stroke={3} />}
          </div>
        </button>

        {selected &&
        <>
          <div style={{ height: 1, background: V.border, margin: '22px -32px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            <Detail label="Funding Amount" value={fmt0(amount)} color={txt} />
            <Detail label={`Est. ${FREQ_LABEL[useFreq]} Payment`} value={fmt2(sched.payment)} color={txt} />
            <div>
              <div style={{ ...S.label, marginBottom: 7 }}>Payment Schedule</div>
              <FreqToggle options={row.offer.freqOptions} value={useFreq} onChange={onFreq} />
            </div>
            <Detail label="Cost of Funding" value={fmt0(row.cost)} color={txt} />
          </div>
        </>
        }
      </div>

      {selected &&
      <>
        <button onClick={onAccept} disabled={isAbove && !canSubmit} className={isAbove ? undefined : 'fw-blue'}
        style={{ ...S.pill, width: '100%', justifyContent: 'center', marginTop: 16, padding: '15px', fontSize: 16,
          background: isAbove ? canSubmit ? V.gold : '#C7CDD4' : V.blue, color: V.white,
          cursor: isAbove && !canSubmit ? 'not-allowed' : 'pointer' }}>
          {isAbove ? 'Submit Request' : 'Accept This Offer'}
        </button>
        <div style={{ ...S.whyBar, justifyContent: 'center', textAlign: 'center' }}>
          <img src="assets/fundwell-sparkle.svg" alt="" style={{ width: 20, height: 20, display: 'block', flexShrink: 0 }} />
          <span>{isAbove ?
            'A Fundwell representative will review your request and follow up within 1 business day.' :
            <>Clicking “Accept This Offer” will <strong>NOT</strong> affect your credit score.</>}</span>
        </div>
      </>
      }
    </div>);

}

function OfferScreen({ offers, onAccept }) {
  const amounts = offers.map((o) => o.amount);
  const minAmt = Math.min(...amounts);
  const maxAmt = Math.max(...amounts);
  const extendedMax = round5k(maxAmt * 1.25);

  const [amount, setAmount] = useState(minAmt);
  const [editing, setEditing] = useState(false);
  const [amtInput, setAmtInput] = useState('');
  const [freq, setFreq] = useState('weekly');
  const [selected, setSelected] = useState(null);
  const [extended, setExtended] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [reason, setReason] = useState('');

  const currentMax = extended ? extendedMax : maxAmt;
  const rows = useMemo(() => buildTermRows(amount, offers), [amount, offers]);
  // default to the 3 labeled terms — shortest (lowest cost), middle (recommended), longest (lowest monthly)
  const visibleRows = useMemo(() => {
    if (showAll || rows.length <= 3) return rows;
    const out = [];
    for (let i = 0; i < 3; i++) out.push(rows[Math.round(i * (rows.length - 1) / 2)]);
    return out;
  }, [rows, showAll]);
  const isAbove = amount > maxAmt;
  const atMax = amount >= maxAmt;
  const reasonOk = reason.trim().length >= 25;

  // frequencies available across the rows (for the schedule toggle)
  const allFreqs = useMemo(() => {
    const s = new Set();
    rows.forEach((r) => Object.keys(r.freqResults).forEach((f) => s.add(f)));
    return [...s];
  }, [rows]);
  const effFreq = allFreqs.includes(freq) ? freq : allFreqs[0];

  const amountPct = (amount - SLIDER_FLOOR) / (currentMax - SLIDER_FLOOR) * 100;
  const approvedPct = (maxAmt - SLIDER_FLOOR) / (currentMax - SLIDER_FLOOR) * 100;

  const commitAmount = () => {
    const v = parseFloat(String(amtInput).replace(/[^0-9.]/g, ''));
    if (!isNaN(v)) setAmount(Math.max(SLIDER_FLOOR, Math.min(currentMax, round5k(v))));
    setEditing(false);
  };
  const pickAmount = (v) => {setAmount(v);setSelected(null);};

  return (
    <div>
      <h1 style={S.sectionTitle}>Congrats! You’re approved for up to {fmt0(maxAmt)}.</h1>
      <p style={{ fontSize: 15, color: V.navy, lineHeight: 1.55, marginTop: 10, marginBottom: 26 }}>
        Select your funding amount, then choose the term that fits your cash flow. Shorter terms typically cost less, while longer terms can lower your monthly equivalent. Selecting an offer will not affect your credit.
      </p>

      {/* AMOUNT */}
      <div style={{ ...S.offerCard, padding: '34px 28px 34px', textAlign: 'center', marginBottom: 22 }}>
        <div style={{ fontFamily: V.display, fontSize: 60, fontWeight: 600, color: V.navy, letterSpacing: '-0.02em', lineHeight: 1 }}>
          {fmt0(amount)}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14, marginBottom: 24, fontSize: 14, color: V.text2 }}>
                    <BrandCheck size={20} /><span>{`You’re approved for ${fmt0(maxAmt)}`}</span>
        </div>
        <div style={{ position: 'relative' }}>
          {extended && !isAbove &&
          <div className="fw-coach" style={{ position: 'absolute', bottom: 30, left: `calc(${amountPct}% + ${(50 - amountPct) * 0.18}px)`, zIndex: 5, background: V.white, color: V.blue, padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600, fontFamily: V.body, lineHeight: 1.4, width: 210, boxShadow: '0 8px 24px rgba(0,20,40,0.16)', border: `1px solid ${V.border}`, pointerEvents: 'none' }}>
            Drag the slider to request a higher amount.
            <span style={{ position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%) rotate(45deg)', width: 12, height: 12, background: V.white, borderRight: `1px solid ${V.border}`, borderBottom: `1px solid ${V.border}`, borderRadius: 2 }} />
          </div>
          }
          <input type="range" min={SLIDER_FLOOR} max={currentMax} step={5000} value={amount} style={{ '--fill': amountPct + '%' }}
          onChange={(e) => pickAmount(Number(e.target.value))} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 11.5, color: V.muted, fontFamily: V.mono }}>
          <span>{fmt0(SLIDER_FLOOR)}</span>
          <span>{fmt0(currentMax)}</span>
        </div>

        {atMax && !extended &&
        <button onClick={() => setExtended(true)} className="fw-soft" style={{ ...S.pill, marginTop: 18, background: V.wash, color: V.blue, border: 'none', width: '100%', justifyContent: 'center', padding: '15px', fontSize: 15.5, fontWeight: 600 }}>
          Need More Capital?
        </button>
        }
      </div>

      {isAbove ?
      /* ABOVE APPROVAL → request box (Sunlit) */
      <div style={{ background: V.sunlit, borderRadius: 8, padding: '24px 26px', marginTop: 4 }}>
        <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start', marginBottom: 18 }}>
          <Icon name="alert-circle" size={19} color={V.blue} style={{ marginTop: 1, flexShrink: 0 }} />
          <span style={{ fontSize: 14.5, color: V.navy, fontFamily: V.body, fontWeight: 500, lineHeight: 1.5 }}>{fmt0(amount)} is above your approved {fmt0(maxAmt)}. Please tell us how you’ll use the additional funding.</span>
        </div>
        <textarea rows={4} value={reason} onChange={(e) => setReason(e.target.value)}
        placeholder="What specifically will the additional capital go toward? (e.g., $30K for inventory from a specific supplier, $15K for a build-out at a new location.) The more detail, the faster we can review."
        style={{ width: '100%', resize: 'vertical', fontSize: 14, color: V.navy, padding: '12px 14px', borderRadius: 8, border: `1px solid ${V.border}`, lineHeight: 1.5, fontFamily: V.body, background: V.white }} />
        <button className="fw-blue"
        onClick={() => onAccept({ amount, reason, request: true })}
        style={{ ...S.pill, width: '100%', justifyContent: 'center', marginTop: 18, padding: '15px', fontSize: 16, background: V.blue, color: V.white, cursor: 'pointer' }}>
          Request Additional Funding
        </button>
        <div style={{ fontSize: 12.5, color: V.muted, textAlign: 'center', marginTop: 10 }}>
          A Fundwell representative will review your request and follow up within 1 business day.
        </div>
      </div> :

      /* IN RANGE → term ladder */
      <>
        <div style={{ marginBottom: 24 }}></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {visibleRows.map((row, i) =>
          <TermCard key={row.term} row={row} amount={amount} freq={freq} onFreq={setFreq}
          tag={i === 0 ? { label: 'Lowest Total Cost', bg: '#DEF5EC', fg: '#001428' } :
          i === Math.floor((visibleRows.length - 1) / 2) ? { label: 'Recommended Term', icon: true, bg: '#DDE7FE', fg: '#001428' } :
          i === visibleRows.length - 1 ? { label: 'Lowest Monthly Equivalent', bg: '#ECE7FB', fg: '#001428' } : null}
          selected={selected === row.term}
          onSelect={() => setSelected(selected === row.term ? null : row.term)}
          onAccept={() => onAccept({ row, amount, term: row.term })}
          isAbove={false} canSubmit={true} />
          )}
        </div>
        {rows.length > 3 &&
        <button onClick={() => setShowAll((v) => !v)} className="fw-invert" style={{ ...S.pill, marginTop: 18, width: '100%', justifyContent: 'center', padding: '16px', background: V.white, color: V.blue, border: `1.5px solid ${V.blue}`, fontSize: 15.5, fontWeight: 600 }}>
          {showAll ? 'Show Fewer Terms' : `Compare All ${rows.length} Term Options`} <Icon name={showAll ? 'chevron-up' : 'chevron-down'} size={17} color={V.blue} />
        </button>
        }
      </>
      }
    </div>);

}

function Banner({ color, bg, border, icon, children }) {
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderLeft: `4px solid ${color}`, borderRadius: 8, padding: '13px 16px', fontSize: 13.5, color: V.text2, lineHeight: 1.5, marginBottom: 18, display: 'flex', gap: 11, alignItems: 'flex-start' }}>
      {icon && <Icon name={icon} size={18} color={color} style={{ marginTop: 1 }} />}
      <span>{children}</span>
    </div>);

}

/* ============================================================
   ADMIN PANEL
   ============================================================ */
const blankDraft = () => ({ funder: '', amount: '', maxTerm: '', buyRate: '1.20', maxPts: '0.14', freqOptions: ['weekly'] });

function AdminPanel({ offers, setOffers }) {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState(blankDraft());

  const setD = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const toggleFreq = (fr) => setDraft((d) => ({ ...d, freqOptions: d.freqOptions.includes(fr) ? d.freqOptions.filter((x) => x !== fr) : [...d.freqOptions, fr] }));

  const startAdd = () => {setEditingId(null);setDraft(blankDraft());setShowForm(true);};
  const startEdit = (o) => {
    setEditingId(o.id);
    setDraft({ funder: o.funder, amount: String(o.amount), maxTerm: String(o.maxTerm), buyRate: String(o.buyRate), maxPts: String(o.maxPts), freqOptions: o.freqOptions });
    setShowForm(true);
  };
  const cancel = () => {setShowForm(false);setEditingId(null);};

  const save = () => {
    const fo = draft.freqOptions.length ? draft.freqOptions : ['weekly'];
    const o = {
      id: editingId ?? Date.now(),
      funder: draft.funder.trim() || 'Funder',
      amount: parseFloat(draft.amount) || 0,
      maxTerm: parseInt(draft.maxTerm) || 6,
      buyRate: parseFloat(draft.buyRate) || 1.2,
      maxPts: parseFloat(draft.maxPts) || 0.14,
      freqOptions: fo
    };
    setOffers((prev) => editingId !== null ? prev.map((x) => x.id === editingId ? o : x) : [...prev, o]);
    cancel();
  };
  const del = (id) => setOffers((prev) => prev.filter((x) => x.id !== id));

  // client-facing sell-rate range across this offer's term band (shortest → longest)
  const sellRange = (o) => {
    const lo = rampedSell(o, TERM_FLOOR);
    const hi = rampedSell(o, o.maxTerm);
    return rate(Math.min(lo, hi)) + ' – ' + rate(Math.max(lo, hi));
  };

  return (
    <div style={S.adminBox}>
      {/* top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 600, color: V.darkBlue, whiteSpace: 'nowrap' }}><Icon name="settings" size={16} color={V.deep} /> Approved offers</span>
        <span style={{ fontSize: 12, color: V.muted }}>Floor {pts(ENGINE.minPts)} · shortest term sells at {pts(ENGINE.minPts + ENGINE.targetAboveMin)} · ramps to each offer’s max</span>
      </div>

      {/* table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
          <thead>
            <tr>
              {['Funder', 'Amount', 'Max term', 'Buy', 'Max pts', 'Sell range', 'Freq', ''].map((h) =>
              <th key={h} style={S.th}>{h}</th>
              )}
            </tr>
          </thead>
          <tbody>
            {offers.map((o) => {
              const editing = editingId === o.id;
              return (
                <tr key={o.id} style={{ background: editing ? V.wash : 'transparent' }}>
                  <td style={{ ...S.td, fontWeight: 600, color: V.blue }}>{o.funder}</td>
                  <td style={{ ...S.td, fontFamily: V.mono }}>{fmt0(o.amount)}</td>
                  <td style={S.td}>{o.maxTerm}mo</td>
                  <td style={{ ...S.td, fontFamily: V.mono }}>{rate(o.buyRate)}</td>
                  <td style={S.td}>{pts(o.maxPts)}</td>
                  <td style={{ ...S.td, fontFamily: V.mono, color: V.green, fontWeight: 600, whiteSpace: 'nowrap' }}>{sellRange(o)}</td>
                  <td style={S.td}>{o.freqOptions.map((f) => FREQ_LABEL[f]).join(' / ')}</td>
                  <td style={{ ...S.td, whiteSpace: 'nowrap' }}>
                    <button onClick={() => startEdit(o)} title="Edit" style={{ ...S.pill, padding: '5px', background: 'transparent', color: V.blue }}><Icon name="pencil" size={15} color={V.blue} /></button>
                    <button onClick={() => del(o.id)} title="Delete" style={{ ...S.pill, padding: '5px', background: 'transparent', color: '#C0362C' }}><Icon name="x" size={15} color="#C0362C" /></button>
                  </td>
                </tr>);

            })}
          </tbody>
        </table>
      </div>

      {/* add / edit */}
      {!showForm &&
      <button onClick={startAdd} className="fw-blue-text" style={{ ...S.pill, marginTop: 12, background: V.white, color: V.blue, border: `1px solid ${V.morning}` }}>
          <Icon name="plus" size={15} color={V.blue} /> Add offer
        </button>
      }

      {showForm &&
      <div style={{ marginTop: 14, padding: 14, borderRadius: 8, background: V.sunlit, border: `1px solid ${editingId !== null ? V.blue : V.border}` }}>
          {editingId !== null &&
        <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: 0.2, color: V.blue, marginBottom: 10 }}>Editing</div>
        }
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'flex-end' }}>
            <Field label="Funder" w={140}><input style={S.input} type="text" value={draft.funder} placeholder="Bitty Advance" onChange={(e) => setD({ funder: e.target.value })} /></Field>
            <Field label="Amount" w={100}><input style={S.input} type="number" value={draft.amount} placeholder="50000" onChange={(e) => setD({ amount: e.target.value })} /></Field>
            <Field label="Max term (mo)" w={100}><input style={S.input} type="number" value={draft.maxTerm} placeholder="12" onChange={(e) => setD({ maxTerm: e.target.value })} /></Field>
            <Field label="Buy rate" w={84}><input style={S.input} type="number" step="0.01" value={draft.buyRate} onChange={(e) => setD({ buyRate: e.target.value })} /></Field>
            <Field label="Max pts" w={80}><input style={S.input} type="number" step="0.01" value={draft.maxPts} onChange={(e) => setD({ maxPts: e.target.value })} /></Field>
            <Field label="Frequencies" w={150}>
              <div style={{ display: 'flex', gap: 14, paddingTop: 7 }}>
                {['daily', 'weekly'].map((fr) =>
              <label key={fr} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: V.text2, cursor: 'pointer' }}>
                  <input type="checkbox" checked={draft.freqOptions.includes(fr)} onChange={() => toggleFreq(fr)} /> {FREQ_LABEL[fr]}
                </label>
              )}
              </div>
            </Field>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
            <button onClick={save} style={{ ...S.pill, background: V.green, color: V.white }}>
              <Icon name="check" size={15} color={V.white} /> {editingId !== null ? 'Save' : 'Add offer'}
            </button>
            <button onClick={cancel} style={{ ...S.pill, background: 'transparent', color: V.text2, border: `1px solid ${V.border}` }}>Cancel</button>
          </div>
          <div style={{ fontSize: 11.5, color: V.muted, marginTop: 10 }}>
            Client-facing rate ramps from buy + {pts(ENGINE.minPts + ENGINE.targetAboveMin)} (shortest term) to buy + max pts (longest). Buy rate, points, and funder are never shown to the client.
          </div>
        </div>
      }
    </div>);

}

function Field({ label, w, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 5, width: w, flexGrow: 1, maxWidth: 160 }}>
      <span style={{ fontSize: 11, color: V.muted, fontWeight: 600 }}>{label}</span>
      {children}
    </label>);

}

/* ============================================================
   SHARE LINK
   ============================================================ */
function encodeConfig(offers) {
  return btoa(JSON.stringify({ o: offers.map(({ id, ...r }) => r) }));
}
function readHash() {
  try {
    const h = window.location.hash.slice(1);
    if (!h) return null;
    const cfg = JSON.parse(atob(h));
    return { offers: cfg.o.map((r, i) => ({ ...r, id: Date.now() + i })) };
  } catch (e) {return null;}
}

/* ============================================================
   APP
   ============================================================ */
function OfferPortal() {
  const initial = useMemo(() => readHash(), []);
  const [offers, setOffers] = useState(initial ? initial.offers : DEFAULT_OFFERS);
  const [shared] = useState(!!initial);
  const [page, setPage] = useState('client'); // 'client' | 'admin'

  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const share = () => {
    const url = window.location.origin + window.location.pathname + '#' + encodeConfig(offers);
    navigator.clipboard?.writeText(url);
    try {window.history.replaceState(null, '', '#' + encodeConfig(offers));} catch (e) {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const accept = (payload) => {
    setToast(payload && payload.request ?
    'Request submitted — a Fundwell rep will follow up within 1 business day.' :
    'Offer accepted — welcome aboard! Funding is on its way.');
    setTimeout(() => setToast(null), 4000);
  };
  const decline = () => {setToast('Offer declined. No problem — reach out anytime to revisit.');setTimeout(() => setToast(null), 4000);};

  return (
    <div style={S.page}>
      {/* TOP BAR */}
      <div style={{ background: V.white, borderBottom: `1px solid ${V.border}` }}>
        <div style={S.topbar}>
          <Logo />
          <div style={S.topActions}>
            {!shared &&
            <button onClick={() => setPage((p) => p === 'admin' ? 'client' : 'admin')} className={page === 'admin' ? undefined : 'fw-toggle'} style={{ ...S.pill, background: page === 'admin' ? V.blue : V.sunlit, color: page === 'admin' ? V.white : V.text2, border: `1px solid ${page === 'admin' ? V.blue : V.border}` }}>
                <Icon name={page === 'admin' ? 'chevron-up' : 'settings'} size={15} color={page === 'admin' ? V.white : V.text2} /> Admin
              </button>
            }
          </div>
        </div>
      </div>

      {page === 'admin' && !shared ?
      <div style={{ ...S.shell, paddingTop: 28 }}>
          {/* ADMIN PAGE */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 22 }}>
            <div>
              <h1 style={S.sectionTitle}>Offer configuration</h1>
              <p style={{ fontSize: 15, color: V.text2, lineHeight: 1.55, marginTop: 8 }}>
                Set up the offers, funders, and pricing. Choose how the client sees them, then preview.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={share} style={{ ...S.pill, background: copied ? V.green : V.greenBg, color: copied ? V.white : V.green, border: `1px solid ${copied ? V.green : V.greenBorder}` }}>
                <Icon name={copied ? 'check' : 'link'} size={15} color={copied ? V.white : V.green} /> {copied ? 'Copied!' : 'Share'}
              </button>
              <button onClick={() => setPage('client')} className="fw-blue" style={{ ...S.pill, background: V.blue, color: V.white, padding: '10px 22px' }}>
                Preview offers <Icon name="arrow-right" size={15} color={V.white} />
              </button>
            </div>
          </div>
          <AdminPanel offers={offers} setOffers={setOffers} />

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontSize: 12.5, color: V.muted, marginTop: 40, lineHeight: 1.5 }}>
            <Icon name="lock" size={14} color={V.muted} /> <span>Your data is protected using industry-leading encryption. · <a href="tel:8662815950" style={{ color: V.text2, textDecoration: 'none' }}>(866) 281-5950</a></span>
          </div>
        </div> :

      <div style={{ ...S.shell, paddingTop: 24 }}>
        {shared &&
        <div style={{ marginBottom: 16 }}>
          <span style={{ ...S.badge, background: V.greenBg, color: V.green, border: `1px solid ${V.greenBorder}` }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: V.green, display: 'inline-block' }} /> Shared offer</span>
        </div>
        }

        <OfferScreen offers={offers} onAccept={accept} onDecline={decline} />

        {/* FOOTER */}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <div style={{ fontSize: 12, color: V.muted, lineHeight: 1.5, maxWidth: 560, margin: '0 auto 14px' }}>
            *Loan payments are collected daily or weekly. Monthly equivalent is shown to help compare terms.
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontSize: 12.5, color: V.muted, lineHeight: 1.5 }}>
            <Icon name="lock" size={14} color={V.muted} /> <span>Your data is protected using industry-leading encryption. · <a href="tel:8662815950" style={{ color: V.text2, textDecoration: 'none' }}>(866) 281-5950</a></span>
          </div>
        </div>
      </div>
      }

      {/* toast */}
      {toast &&
      <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: V.navy, color: V.white, padding: '13px 20px', borderRadius: 12, fontSize: 13.5, fontWeight: 500, boxShadow: '0 8px 30px rgba(0,44,96,0.30)', maxWidth: 'calc(100vw - 40px)', zIndex: 50 }}>
          {toast}
        </div>
      }
    </div>);

}