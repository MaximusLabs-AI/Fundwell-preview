const { useState } = React;

/* ============================================================
   BRAND CONSTANTS  (mirrors the other portal pages)
   ============================================================ */
const V = {
  blue: '#0043F2',
  blueHover: '#0034BD',
  deep: '#4369CC',
  morning: '#7FA1F8',
  blue300: '#B5C9FB',
  wash: '#EAF0FE',
  wash2: '#DCE7FD',
  cardWash: '#EEF3FD',
  navy: '#001428',
  darkBlue: '#012C59',
  text2: 'rgba(0,20,40,0.72)',
  label: 'rgba(0,20,40,0.75)',
  muted: 'rgba(0,20,40,0.50)',
  bg: '#FFFFFF',
  sidebar: '#E9F0FE',
  sunlit: '#F8F4F0',
  white: '#FFFFFF',
  border: '#E6E6E6',
  borderStrong: '#D0D0D0',
  green: '#24BC8F',
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"
};

const fmt0 = (n) => '$' + Math.round(n).toLocaleString('en-US');
const fmt2 = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ============================================================
   ICONS
   ============================================================ */
const ICONS = {
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'headphones': '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5a9 9 0 0 1 18 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
};

function Icon({ name, size = 18, color = 'currentColor', stroke = 2, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    style={{ flexShrink: 0, display: 'block', ...style }}
    dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }} />);

}

function Logo() {
  return (
    <img src="assets/fundwell-logo-blue.svg" alt="Fundwell" style={{ height: 24, width: 'auto', display: 'block' }} />);

}

/* small info affordance next to a label */
function InfoTip({ text }) {
  return (
    <span title={text} style={{ display: 'inline-flex', cursor: 'help', marginLeft: 5, verticalAlign: 'middle' }}>
      <Icon name="info" size={13} color={V.muted} stroke={2} />
    </span>);

}

const S = {
  page: { minHeight: '100vh', background: V.bg, display: 'flex', fontFamily: V.body, color: V.navy },
  sidebar: { width: 290, flexShrink: 0, background: V.sidebar, minHeight: '100vh', padding: '32px 32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' },
  main: { flex: 1, minWidth: 0, padding: '34px 56px 56px', maxWidth: 1340 },
  h1: { fontFamily: V.display, fontSize: 34, fontWeight: 500, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em', margin: 0 },
  eyebrow: { fontFamily: V.display, fontSize: 12, fontWeight: 500, color: V.label, letterSpacing: 1, textTransform: 'uppercase' },
  label: { fontFamily: V.display, fontSize: 14, fontWeight: 500, color: V.label },
  value: { fontFamily: V.display, fontSize: 21, fontWeight: 600, color: V.navy, letterSpacing: '-0.01em', marginTop: 7 },
  pill: { borderRadius: 40, padding: '13px 26px', fontSize: 15, fontWeight: 600, fontFamily: V.body, cursor: 'pointer', border: '1px solid transparent', display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' },
  tag: { display: 'inline-flex', alignItems: 'center', fontFamily: V.display, fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: V.blue, background: V.wash2, padding: '5px 11px', borderRadius: 6 }
};

/* ============================================================
   OFFER DATA  — rep-prepared, would arrive from the offer record
   ============================================================ */
const OFFER = {
  firstName: 'Cassandra',
  business: 'Romaco Building Services Inc.',
  offerId: '533DC42F',
  options: [
  { product: 'Line of Credit', amountLabel: 'Credit available', amount: 150000, payback: 228000, factor: 1.52, nPay: 24, payment: 9500, freq: 'Monthly', blurb: 'Pull funds the moment you need them and pay interest only on the active balance.' },
  { product: 'Term Loan', amountLabel: 'Funding Amount', amount: 225000, payback: 306000, factor: 1.36, nPay: 104, payment: 2942.31, freq: 'Weekly', blurb: 'A fixed amount up front with predictable payments over a set term.' },
  { product: 'Revenue-Based Financing', amountLabel: 'Funding Amount', amount: 105000, payback: 141750, factor: 1.35, nPay: 48, payment: 2953.12, freq: 'Weekly', blurb: 'Repayments flex with your revenue — more in strong months, less in slow ones.' }]

};

const TIPS = {
  payback: 'The total amount you’ll repay over the full term, including all costs.',
  factor: 'A simple multiplier on your funded amount that represents the total cost of capital.',
  nPay: 'The total number of scheduled payments across the term.',
  payment: 'Your estimated payment per scheduled period. Final amount is confirmed at closing.',
  freq: 'How often payments are collected.',
  amount: 'The funding amount prepared for this option.'
};

/* ============================================================
   OFFER CARD
   ============================================================ */
function OfferCard({ opt, index, onAccept, accepted }) {
  const isAccepted = accepted === index;
  const dimmed = accepted != null && !isAccepted;

  const Detail = ({ label, value, tip }) =>
  <div>
      <div style={S.label}>{label}<InfoTip text={tip} /></div>
      <div style={S.value}>{value}</div>
    </div>;


  return (
    <div className="fw-card" style={{ background: V.white, borderRadius: 16, padding: 14, marginBottom: 24, border: `1.5px solid ${isAccepted ? V.green : V.border}`, boxShadow: '0 2px 6px rgba(0,0,0,0.05), 0 12px 22px rgba(0,0,0,0.04)', opacity: dimmed ? 0.6 : 1, transition: 'opacity .2s ease, transform .16s ease, box-shadow .16s ease, border-color .2s ease' }}>
      {/* WHITE HEADER BAND — option tag (left) + lender (right) */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '8px 14px 16px' }}>
        <span style={S.tag}>Option {index + 1}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 34, height: 34, borderRadius: 9, background: V.white, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,20,40,0.08)' }}>
            <img src="assets/fundwell-mark.svg" alt="" style={{ width: 20, height: 20, display: 'block' }} />
          </span>
          <span style={{ fontFamily: V.display, fontSize: 17, fontWeight: 600, color: V.navy }}>Fundwell</span>
        </div>
      </div>

      {/* INFO PANEL — product + amount + details on the wash */}
      <div style={{ background: V.cardWash, borderRadius: 12, padding: '24px 28px 26px' }}>
        {/* header: product  /  amount */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
          <div style={{ fontFamily: V.display, fontSize: 27, fontWeight: 500, color: V.navy, letterSpacing: '-0.02em', lineHeight: 1.1 }}>{opt.product}</div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ ...S.label, whiteSpace: 'nowrap' }}>{opt.amountLabel}<InfoTip text={TIPS.amount} /></div>
            <div style={{ fontFamily: V.display, fontSize: 48, fontWeight: 600, color: V.navy, letterSpacing: '-0.02em', lineHeight: 1, marginTop: 6 }}>{fmt0(opt.amount)}</div>
          </div>
        </div>

        <div style={{ height: 1, background: V.blue300, opacity: 0.55, margin: '22px 0 20px' }} />

        {/* detail row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20, alignItems: 'start' }}>
          <Detail label="Total payback" value={fmt2(opt.payback)} tip={TIPS.payback} />
          <Detail label="Factor rate" value={opt.factor.toFixed(2)} tip={TIPS.factor} />
          <Detail label="Number of payments" value={opt.nPay} tip={TIPS.nPay} />
          <Detail label="Estimated payment" value={fmt2(opt.payment)} tip={TIPS.payment} />
          <Detail label="Payment frequency" value={opt.freq} tip={TIPS.freq} />
        </div>
      </div>

      {/* FOOTER actions — on white, below the panel */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16, padding: '18px 14px 8px', flexWrap: 'wrap' }}>
        {isAccepted &&
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: V.body, fontSize: 14, fontWeight: 500, color: V.green }}>
          <Icon name="check" size={16} color={V.green} stroke={2.6} /> Offer accepted — your rep will be in touch.
        </span>
        }
        <button onClick={() => onAccept(index)} className="fw-blue"
        style={{ ...S.pill, background: V.blue, color: V.white }}>
          {isAccepted ? 'Accepted' : 'Accept This Offer'}
        </button>
      </div>
    </div>);

}

/* ============================================================
   APP
   ============================================================ */
function OfferSummary() {
  const [accepted, setAccepted] = useState(null);
  const [declined, setDeclined] = useState(false);
  const n = OFFER.options.length;

  return (
    <div style={S.page}>
      {/* SIDEBAR */}
      <aside style={S.sidebar}>
        <div>
          <Logo />
          <div style={{ marginTop: 40 }}>
            <div style={S.eyebrow}>Offer status</div>
            <div style={{ fontFamily: V.display, fontSize: 17, fontWeight: 600, color: V.navy, marginTop: 8 }}>
              {declined ? 'Declined' : accepted != null ? 'Option ' + (accepted + 1) + ' accepted' : n + ' options delivered'}
            </div>
          </div>
        </div>
        <div>
          <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 12.5, color: V.text2, lineHeight: 1.5, marginBottom: 16 }}>
            <Icon name="lock" size={14} color={V.muted} style={{ marginTop: 2 }} />
            <span>Your data is protected using industry-leading 2048-bit SSL encryption.</span>
          </div>
          <a href="#" onClick={(e) => e.preventDefault()} className="fw-blue-text" style={{ fontSize: 13, fontWeight: 500, color: V.blue, textDecoration: 'underline', textUnderlineOffset: 2 }}>Terms and Agreements</a>
        </div>
      </aside>

      {/* MAIN */}
      <main style={S.main}>
        {/* top row */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24, fontSize: 14, color: V.text2 }}>
          <span>Need help? <a href="tel:8662815950" className="fw-blue-text" style={{ color: V.blue, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 2, marginLeft: 4 }}>(866) 281-5950</a></span>
        </div>

        {/* heading */}
        <h1 style={S.h1}>Hi {OFFER.firstName}, here are your funding options.</h1>
        <p style={{ fontSize: 16, color: V.navy, lineHeight: 1.55, marginTop: 12, marginBottom: 6, maxWidth: 680 }}>
          We’ve prepared <strong style={{ fontWeight: 600 }}>{n} options</strong> for {OFFER.business} Pick the one that works best — or let us know if none of them fit.
        </p>
        <div style={{ fontSize: 13.5, color: V.muted, marginBottom: 30 }}>Offer ID <strong style={{ fontWeight: 600, color: V.text2 }}>{OFFER.offerId}</strong></div>

        {/* offer cards */}
        {OFFER.options.map((opt, i) =>
        <OfferCard key={i} opt={opt} index={i} accepted={accepted} onAccept={setAccepted} />
        )}

        {/* footer actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginTop: 28 }}>
          <a href="#" onClick={(e) => e.preventDefault()} className="fw-blue-text" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, fontWeight: 600, color: V.blue, textDecoration: 'none' }}>
            <Icon name="headphones" size={17} color={V.blue} /> Speak to an Agent
          </a>
          <button onClick={() => {setDeclined(true);setAccepted(null);}} className="fw-secondary"
          style={{ ...S.pill, background: V.white, color: V.navy, border: `1.5px solid ${V.navy}` }}>
            {declined ? 'Declined' : 'None of These Work — Decline'}
          </button>
        </div>

        {/* page footer */}
        <div style={{ textAlign: 'center', fontSize: 13, color: V.muted, marginTop: 48 }}>
          © 2026 Fundwell, Inc. All rights reserved.
        </div>
      </main>
    </div>);

}