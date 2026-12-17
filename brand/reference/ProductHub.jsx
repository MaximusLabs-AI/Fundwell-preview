const { useState } = React;

/* ============================================================
   BRAND CONSTANTS  (mirrors OfferPortal.jsx — keep in sync)
   ============================================================ */
const V = {
  blue: '#0043F2',
  blueHover: '#0034BD',
  deep: '#4369CC',
  morning: '#7FA1F8',
  blue300: '#B5C9FB',
  wash: '#EAF0FE',
  wash2: '#DCE7FD',
  navy: '#001428',
  darkBlue: '#012C59',
  text2: 'rgba(0,20,40,0.72)',
  muted: 'rgba(0,20,40,0.50)',
  bg: '#FFFFFF',
  sunlit: '#F8F4F0',
  white: '#FFFFFF',
  border: '#E6E6E6',
  borderStrong: '#D0D0D0',
  green: '#24BC8F',
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif",
  shadow: '0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)'
};

const fmt0 = (n) => '$' + Math.round(n).toLocaleString('en-US');

/* ============================================================
   ICONS
   ============================================================ */
const ICONS = {
  'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/><path d="M18 12a2 2 0 0 0 0 4h3v-4Z"/>',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/>',
  'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'pencil': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>'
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
    <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <img src="assets/fundwell-logo-blue.svg" alt="Fundwell" style={{ height: 22, width: 'auto', display: 'block' }} />
    </a>);

}

/* Fundwell brand check — green dashed ring + blue check */
function BrandCheck({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ display: 'block', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10.6" stroke="#24BC8F" strokeWidth="2" strokeDasharray="3.7 1.15" />
      <path d="M7.4 12.5l2.9 2.9L16.7 8.4" stroke="#0043F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>);

}

/* ============================================================
   STYLES
   ============================================================ */
const S = {
  page: { minHeight: '100vh', background: V.bg, paddingBottom: 56 },
  shell: { maxWidth: 1120, margin: '0 auto', padding: '0 20px' },
  topbar: { maxWidth: 1120, margin: '0 auto', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 },
  pill: { borderRadius: 40, padding: '10px 18px', fontSize: 14, fontWeight: 500, fontFamily: V.body, cursor: 'pointer', border: '1px solid transparent', display: 'inline-flex', alignItems: 'center', gap: 7, transition: 'background .2s ease, color .2s ease', whiteSpace: 'nowrap' },
  sectionTitle: { fontSize: 32, fontWeight: 500, fontFamily: V.display, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em' },
  productCard: { background: V.white, borderRadius: 8, border: '1px solid rgba(0,0,0,0.06)', boxShadow: V.shadow, padding: '32px 24px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: '1 1 240px', maxWidth: 380 },
  iconChip: { width: 64, height: 64, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', marginBottom: 24 },
  label: { fontSize: 14, color: 'rgba(0,20,40,0.75)', fontWeight: 500 },
  // admin
  adminBox: { background: V.white, borderRadius: 8, border: `1px solid ${V.border}`, padding: 18, marginBottom: 24, boxShadow: V.shadow },
  th: { fontSize: 11, color: V.muted, fontWeight: 600, letterSpacing: 0.3, textAlign: 'left', padding: '8px 8px' },
  td: { fontSize: 13, color: V.navy, padding: '10px 8px', borderTop: `1px solid ${V.border}` },
  input: { fontSize: 13, padding: '8px 9px', borderRadius: 4, border: `1px solid ${V.border}`, background: V.white, color: V.navy, width: '100%', fontFamily: V.body }
};

/* ============================================================
   PRODUCT DATA
   - "slider" flags which products route to the term-ladder slider.
   - Revenue-Based Financing is the slider we already built (index.html).
   ============================================================ */
const DEFAULT_PRODUCTS = [
{ id: 1, name: 'Line of Credit', icon: 'refresh-cw', dollar: true, accent: { chip: '#E7EDFD', fg: '#0043F2' }, amount: 150000, href: 'Line of Credit.html', approved: true },
{ id: 2, name: 'Flex Line', icon: 'wallet', accent: { chip: '#E1F6F0', fg: '#15A88C' }, amount: 60000, href: null, approved: true },
{ id: 3, name: 'Term Loan', icon: 'landmark', accent: { chip: '#E5F5EA', fg: '#1E9E57' }, amount: 100000, href: null, approved: true },
{ id: 4, name: 'Revenue-Based Financing', icon: 'trending-up', accent: { chip: '#EEE7FB', fg: '#8453E8' }, amount: 75000, href: 'index.html', approved: true }];


/* ============================================================
   PRODUCT CARD
   ============================================================ */
function ProductCard({ p, onSelect }) {
  return (
    <div className="fw-card" style={S.productCard}>
      <div style={{ ...S.iconChip, background: '#7FA1F814' }}>
        <Icon name={p.icon} size={32} color={V.blue} stroke={2} />
        {p.dollar &&
        <span style={{ position: 'absolute', fontFamily: V.display, fontWeight: 600, fontSize: 13, color: V.blue, lineHeight: 1 }}>$</span>
        }
      </div>

      <div style={{ fontFamily: V.display, fontSize: 22, fontWeight: 500, color: V.navy, lineHeight: 1.15, letterSpacing: '-0.02em', minHeight: 52, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>{p.name}</div>

      <div style={{ background: V.sunlit, borderRadius: 8, padding: '16px 18px', width: '100%', marginTop: 24, marginBottom: 22 }}>
        <div style={{ ...S.label, marginBottom: 4, whiteSpace: 'nowrap', textAlign: 'center' }}>Approved up to</div>
        <div style={{ fontFamily: V.display, fontSize: 27, fontWeight: 600, color: V.navy, letterSpacing: '-0.02em' }}>{fmt0(p.amount)}</div>
      </div>

      <button onClick={() => onSelect(p)} className="fw-blue" style={{ ...S.pill, width: '100%', justifyContent: 'center', padding: '13px', fontSize: 15, fontWeight: 600, background: V.blue, color: V.white }}>
        View Offers
      </button>
    </div>);

}

/* ============================================================
   ADMIN — edit product display + approved amount
   ============================================================ */
function AdminPanel({ products, setProducts }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({ name: '', amount: '' });

  const startEdit = (p) => {setEditingId(p.id);setDraft({ name: p.name, amount: String(p.amount) });};
  const cancel = () => setEditingId(null);
  const save = () => {
    setProducts((prev) => prev.map((x) => x.id === editingId ? { ...x, name: draft.name.trim() || x.name, amount: parseFloat(draft.amount) || x.amount } : x));
    cancel();
  };
  const toggleApproved = (id) => setProducts((prev) => prev.map((x) => x.id === id ? { ...x, approved: !x.approved } : x));

  const shownCount = products.filter((p) => p.approved).length;

  return (
    <div style={S.adminBox}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Icon name="settings" size={16} color={V.deep} />
          <span style={{ fontSize: 13, fontWeight: 600, color: V.darkBlue }}>Funding products</span>
        </div>
        <span style={{ fontSize: 12, color: V.muted }}>{shownCount} of {products.length} shown to the client</span>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 600 }}>
          <thead>
            <tr>{['Show', 'Product', 'Approved up to', 'Routes to', ''].map((h) => <th key={h} style={S.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const editing = editingId === p.id;
              return (
                <tr key={p.id} style={{ background: editing ? V.wash : 'transparent', opacity: p.approved ? 1 : 0.5 }}>
                  <td style={{ ...S.td, width: 44 }}>
                    <button onClick={() => toggleApproved(p.id)} title={p.approved ? 'Hide from client' : 'Show to client'} aria-pressed={p.approved}
                      style={{ width: 38, height: 22, borderRadius: 40, border: 'none', cursor: 'pointer', padding: 0, position: 'relative', background: p.approved ? V.blue : V.borderStrong, transition: 'background .15s ease' }}>
                      <span style={{ position: 'absolute', top: 2, left: p.approved ? 18 : 2, width: 18, height: 18, borderRadius: '50%', background: V.white, transition: 'left .15s ease', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
                    </button>
                  </td>
                  <td style={{ ...S.td, fontWeight: 600, color: V.blue }}>
                    {editing ? <input style={S.input} value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} /> : p.name}
                  </td>
                  <td style={S.td}>
                    {editing ? <input style={{ ...S.input, maxWidth: 120 }} type="number" value={draft.amount} onChange={(e) => setDraft((d) => ({ ...d, amount: e.target.value }))} /> : fmt0(p.amount)}
                  </td>
                  <td style={{ ...S.td, color: V.muted }}>{p.href ? 'Slider' : '— not connected —'}</td>
                  <td style={{ ...S.td, whiteSpace: 'nowrap' }}>
                    {editing ?
                    <span style={{ display: 'inline-flex', gap: 8 }}>
                      <button onClick={save} style={{ ...S.pill, padding: '6px 12px', fontSize: 12.5, background: V.green, color: V.white }}><Icon name="check" size={14} color={V.white} /> Save</button>
                      <button onClick={cancel} style={{ ...S.pill, padding: '6px 12px', fontSize: 12.5, background: 'transparent', color: V.text2, border: `1px solid ${V.border}` }}>Cancel</button>
                    </span> :
                    <button onClick={() => startEdit(p)} className="fw-blue-text" style={{ ...S.pill, padding: '6px 10px', background: 'transparent', color: V.blue }}><Icon name="pencil" size={14} color={V.blue} /></button>}
                  </td>
                </tr>);

            })}
          </tbody>
        </table>
      </div>
    </div>);

}

/* ============================================================
   APP
   ============================================================ */
function ProductHub() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [page, setPage] = useState('client');
  const shown = products.filter((p) => p.approved);
  const maxApproved = shown.length ? Math.max(...shown.map((p) => p.amount)) : 0;

  const select = (p) => {
    if (p.href) {window.location.href = p.href;}
    // products without a connected slider are wired later
  };

  return (
    <div style={S.page}>
      {/* TOP BAR */}
      <div style={{ background: V.white, borderBottom: `1px solid ${V.border}` }}>
        <div style={S.topbar}>
          <Logo />
          <button onClick={() => setPage((p) => p === 'admin' ? 'client' : 'admin')} className={page === 'admin' ? undefined : 'fw-toggle'} style={{ ...S.pill, background: page === 'admin' ? V.blue : V.sunlit, color: page === 'admin' ? V.white : V.text2, border: `1px solid ${page === 'admin' ? V.blue : V.border}` }}>
            <Icon name={page === 'admin' ? 'chevron-up' : 'settings'} size={15} color={page === 'admin' ? V.white : V.text2} /> Admin
          </button>
        </div>
      </div>

      <div style={{ ...S.shell, paddingTop: 24 }}>
        {page === 'admin' &&
        <AdminPanel products={products} setProducts={setProducts} />
        }

        {/* HEADER — same treatment as the slider page */}
        <h1 style={S.sectionTitle}>Congrats! You’re approved for {shown.length} funding option{shown.length === 1 ? '' : 's'} up to {fmt0(maxApproved)}.</h1>
        <p style={{ fontSize: 15, color: V.navy, lineHeight: 1.55, marginTop: 10, marginBottom: 44 }}>
          Choose a funding product to review offers, select your amount, and compare terms. Selecting a product won’t affect your credit.
        </p>

        {/* PRODUCT GRID — cards widen when fewer are shown */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 20, maxWidth: shown.length >= 4 ? '100%' : shown.length === 3 ? 1000 : shown.length === 2 ? 740 : 360, margin: '0 auto' }}>
          {shown.map((p) => <ProductCard key={p.id} p={p} onSelect={select} />)}
        </div>

        {/* FOOTER */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontSize: 12.5, color: V.muted, marginTop: 44, lineHeight: 1.5 }}>
          <Icon name="lock" size={14} color={V.muted} /> <span>Your data is protected using industry-leading encryption. · <a href="tel:8662815950" style={{ color: V.text2, textDecoration: 'none' }}>(866) 281-5950</a></span>
        </div>
      </div>
    </div>);

}