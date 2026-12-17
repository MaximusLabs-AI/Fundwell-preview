const { useState } = React;

const V = {
  blue: '#0043F2', blueHover: '#0034BD', blue300: '#B5C9FB',
  navy: '#001428', darkBlue: '#012C59',
  label: 'rgba(0,20,40,0.75)', muted: 'rgba(0,20,40,0.50)',
  white: '#FFFFFF', sunlit: '#F8F4F0', border: '#E6E6E6', green: '#24BC8F',
  panel: 'rgba(127,161,248,0.08)',
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif"
};

const fmt0 = (n) => '$' + Math.round(n).toLocaleString('en-US');

const ICONS = {
  'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
};
function Icon({ name, size = 18, color = 'currentColor', stroke = 2 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, display: 'block' }} dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}></svg>;
}

/* Offer data — tags below are computed from these values, never hardcoded */
const OFFERS = [
{ id: 1, lender: 'OnDeck', amount: 75000, term: 12, factor: 1.28, schedule: 'Weekly', product: 'Line of Credit', blurb: 'Pull funds the moment you need them and pay interest only on the active balance.' },
{ id: 2, lender: 'Credibly', amount: 100000, term: 18, factor: 1.32, schedule: 'Monthly', product: 'Term Loan', blurb: 'Get the full amount upfront with fixed monthly payments through the entire term.' },
{ id: 3, lender: 'Rail', amount: 105000, term: 12, factor: 1.35, schedule: 'Weekly', product: 'Revenue-Based Financing', blurb: 'Your weekly payments rise and fall with revenue rather than on a fixed schedule.' }];


const TAGS = [
{ key: 'amount', label: 'Highest Amount', bg: '#DDE7FE', fg: '#001428', pick: (o) => o.amount, best: 'max' },
{ key: 'term', label: 'Longest Term', bg: '#ECE7FB', fg: '#001428', pick: (o) => o.term, best: 'max' },
{ key: 'rate', label: 'Lowest Rate', bg: '#DEF5EC', fg: '#001428', pick: (o) => o.factor, best: 'min' }];


// Every offer that matches the winning value earns the tag (ties share it).
function computeTags(offers) {
  const out = {};
  offers.forEach((o) => {out[o.id] = [];});
  TAGS.forEach((t) => {
    const vals = offers.map(t.pick);
    const target = t.best === 'max' ? Math.max(...vals) : Math.min(...vals);
    offers.forEach((o) => {if (t.pick(o) === target) out[o.id].push(t);});
  });
  return out;
}

const S = {
  label: { fontFamily: V.display, fontSize: 14, fontWeight: 500, color: V.label },
  value: { fontFamily: V.display, fontSize: 20, fontWeight: 600, color: V.navy, marginTop: 6, letterSpacing: '-0.01em' },
  pill: { borderRadius: 40, padding: '14px 26px', fontSize: 16, fontWeight: 600, fontFamily: V.body, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', whiteSpace: 'nowrap' }
};

function Detail({ label, value }) {
  return <div><div style={S.label}>{label}</div><div style={S.value}>{value}</div></div>;
}

function OfferCard({ o, tags, status, onAccept, onDecline }) {
  const accepted = status === 'accepted';
  const declined = status === 'declined';
  return (
    <div className="fw-card" style={{ position: 'relative', overflow: 'hidden', background: V.white, borderRadius: 8, border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 6px rgba(0,0,0,0.05), 0 12px 22px rgba(0,0,0,0.04)', padding: '52px 16px 20px', opacity: declined ? 0.55 : 1 }}>
      {tags.length > 0 &&
      <div style={{ position: 'absolute', top: 0, left: 0, display: 'flex', zIndex: 2 }}>
          {tags.map((t, i) =>
        <span key={t.key} style={{ background: t.bg, color: t.fg, fontFamily: V.display, fontWeight: 500, fontSize: 12.5, letterSpacing: 1, textTransform: 'uppercase', padding: '8px 16px', borderRadius: i === tags.length - 1 ? '0 0 12px 0' : 0 }}>{t.label}</span>
        )}
        </div>
      }

      <div style={{ background: V.panel, border: `1px solid ${V.border}`, borderRadius: 12, padding: '20px 24px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap', paddingBottom: 20, borderBottom: `1px solid ${V.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <img src={`assets/lender-${o.lender.toLowerCase()}.png`} alt={o.lender} style={{ width: 46, height: 46, display: 'block', flexShrink: 0 }} />
            <span style={{ fontFamily: V.display, fontSize: 20, fontWeight: 500, color: V.navy }}>{o.lender}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={S.label}>Funding Amount</div>
            <div style={{ fontFamily: V.display, fontSize: 36, fontWeight: 600, color: V.navy, letterSpacing: '-0.02em', lineHeight: 1, marginTop: 6 }}>{fmt0(o.amount)}</div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap', paddingTop: 20 }}>
          <Detail label="Term Length" value={`${o.term} Months`} />
          <Detail label="Factor Rate" value={o.factor.toFixed(2)} />
          <Detail label="Payment Schedule" value={o.schedule} />
          <Detail label="Product Type" value={o.product} />
        </div>
      </div>

      <div style={{ background: V.sunlit, borderRadius: 8, padding: '18px 24px', marginTop: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="assets/fundwell-sparkle.svg" alt="" style={{ width: 20, height: 20, display: 'block', flexShrink: 0 }} />
        <span style={{ fontFamily: V.body, fontSize: 15, color: V.darkBlue, lineHeight: 1.5 }}>{o.blurb}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap', padding: '24px 2px 0' }}>
        <a href="#" onClick={(e) => e.preventDefault()} className="fw-blue-text" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: V.body, fontSize: 15, fontWeight: 500, color: V.blue, textDecoration: 'underline', textUnderlineOffset: 3 }}>
          View Details <Icon name="external-link" size={16} color={V.blue} />
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          {accepted && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 500, color: V.green }}><Icon name="check" size={16} color={V.green} stroke={2.6} /> Offer accepted</span>}
          {!accepted &&
          <button onClick={onDecline} className={declined ? undefined : 'fw-secondary'} style={{ ...S.pill, padding: '14px 24px', background: V.white, color: V.navy, border: `1px solid ${V.navy}` }}>{declined ? 'Declined' : 'Decline'}</button>
          }
          <button onClick={onAccept} className="fw-blue" style={{ ...S.pill, background: V.blue, color: V.white, border: `1px solid ${V.blue}` }}>{accepted ? 'Accepted' : 'Accept Offer'}</button>
        </div>
      </div>
    </div>);

}

function OfferCompare() {
  const [status, setStatus] = useState({});
  const tags = computeTags(OFFERS);
  const maxAmt = Math.max(...OFFERS.map((o) => o.amount));
  const set = (id, s) => setStatus((p) => s === 'accepted' ? { [id]: 'accepted' } : { ...p, [id]: s });

  return (
    <div style={{ minHeight: '100vh', background: V.white, paddingBottom: 56 }}>
      <div style={{ borderBottom: `1px solid ${V.border}` }}>
        <div style={{ maxWidth: 840, margin: '0 auto', padding: '18px 24px' }}>
          <img src="assets/fundwell-logo-blue.svg" alt="Fundwell" style={{ height: 22, display: 'block' }} />
        </div>
      </div>
      <div style={{ maxWidth: 840, margin: '0 auto', padding: '32px 24px 0' }}>
        <h1 style={{ fontFamily: V.display, fontSize: 32, fontWeight: 500, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em' }}>Congrats! You’re approved for {OFFERS.length} funding options up to {fmt0(maxAmt)}.</h1>
        <p style={{ fontSize: 15, color: V.navy, lineHeight: 1.55, marginTop: 10, marginBottom: 32 }}>Compare your offers side by side and accept the one that fits your business. Reviewing won’t affect your credit.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {[...OFFERS].sort((a, b) => b.amount - a.amount).map((o) =>
          <OfferCard key={o.id} o={o} tags={tags[o.id]} status={status[o.id]}
          onAccept={() => set(o.id, 'accepted')} onDecline={() => set(o.id, 'declined')} />
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontSize: 12.5, color: V.muted, marginTop: 44 }}>
          <Icon name="lock" size={14} color={V.muted} /><span>Your data is protected using industry-leading encryption. · <a href="tel:8662815950" style={{ color: V.darkBlue, textDecoration: 'none' }}>(866) 281-5950</a></span>
        </div>
      </div>
    </div>);

}