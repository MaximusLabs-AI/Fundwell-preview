const { useState, useRef } = React;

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
  navy: '#001428',
  darkBlue: '#012C59',
  text2: 'rgba(0,20,40,0.72)',
  label: 'rgba(0,20,40,0.75)',
  muted: 'rgba(0,20,40,0.50)',
  bg: '#FFFFFF',
  sunlit: '#F8F4F0',
  white: '#FFFFFF',
  border: '#E6E6E6',
  borderStrong: '#D0D0D0',
  green: '#24BC8F',
  greenWash: '#E9F8F2',
  display: "'Early Sans Variable', ui-sans-serif, system-ui, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, sans-serif",
  shadow: '0 2px 6px rgba(0,0,0,0.08), 0 12px 18px rgba(0,0,0,0.05)'
};

const MAX_BYTES = 10 * 1024 * 1024;
const ACCEPT = ['image/png', 'image/jpeg', 'application/pdf'];
const fmtSize = (b) => b < 1024 * 1024 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1024 / 1024).toFixed(1) + ' MB';

/* ============================================================
   ICONS
   ============================================================ */
const ICONS = {
  'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  'file': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>'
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

const S = {
  page: { minHeight: '100vh', background: V.bg, paddingBottom: 56 },
  shell: { maxWidth: 800, margin: '0 auto', padding: '0 20px' },
  topbar: { maxWidth: 800, margin: '0 auto', padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 32, fontWeight: 500, fontFamily: V.display, color: V.navy, lineHeight: 1.1, letterSpacing: '-0.03em' },
  fieldLabel: { fontSize: 18, fontWeight: 500, fontFamily: V.display, color: V.navy, marginBottom: 10 },
  pill: { borderRadius: 40, padding: '14px 28px', fontSize: 16, fontWeight: 600, fontFamily: V.body, cursor: 'pointer', border: '1px solid transparent', display: 'inline-flex', alignItems: 'center', gap: 8 }
};

/* ============================================================
   DROPZONE
   ============================================================ */
function Dropzone({ label, file, error, onFile, onClear }) {
  const [drag, setDrag] = useState(false);
  const inputRef = useRef(null);

  const handle = (f) => {
    if (!f) return;
    if (!ACCEPT.includes(f.type)) {onFile(null, 'That file type isn’t supported. Please upload a PNG, JPG, or PDF.');return;}
    if (f.size > MAX_BYTES) {onFile(null, 'That file is over 10 MB. Please upload a smaller file.');return;}
    onFile(f, null);
  };

  const onDrop = (e) => {e.preventDefault();setDrag(false);handle(e.dataTransfer.files && e.dataTransfer.files[0]);};

  const borderColor = error ? '#C7402E' : file ? V.green : drag ? V.blue : V.blue300;
  const bg = error ? '#FCF2F0' : file ? V.greenWash : drag ? V.wash2 : V.wash;

  return (
    <div>
      <div style={S.fieldLabel}>{label}</div>

      {file ?
      /* FILLED — success state */
      <div style={{ border: `1.5px solid ${V.green}`, background: V.greenWash, borderRadius: 12, padding: '20px 22px', display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', background: V.white, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 1px 3px rgba(0,20,40,0.10)' }}>
          <Icon name="check" size={20} color={V.green} stroke={2.6} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: V.display, fontSize: 16, fontWeight: 600, color: V.navy, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{file.name}</div>
          <div style={{ fontSize: 13, color: V.muted, marginTop: 2 }}>{fmtSize(file.size)} · Uploaded</div>
        </div>
        <button onClick={onClear} aria-label="Remove file" className="fw-blue-text"
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 8, borderRadius: 8, color: V.text2, display: 'flex' }}>
          <Icon name="x" size={18} color="currentColor" />
        </button>
      </div> :

      /* EMPTY — dropzone */
      <div
        onClick={() => inputRef.current && inputRef.current.click()}
        onDragOver={(e) => {e.preventDefault();setDrag(true);}}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        style={{ border: `1.5px dashed ${borderColor}`, background: bg, borderRadius: 12, padding: '34px 24px', textAlign: 'center', cursor: 'pointer', transition: 'background .15s ease, border-color .15s ease' }}>
        <div style={{ width: 48, height: 48, borderRadius: '50%', background: V.white, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 3px rgba(0,20,40,0.10)', marginBottom: 14 }}>
          <Icon name="upload" size={20} color={V.blue} stroke={2} />
        </div>
        <div style={{ fontFamily: V.body, fontSize: 16, fontWeight: 500, color: V.navy }}>
          Drag and drop your file, or <span className="fw-blue-text" style={{ color: V.blue, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 2 }}>browse</span>
        </div>
        <div style={{ fontSize: 13, color: error ? '#C7402E' : V.muted, marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          {error && <Icon name="alert-circle" size={14} color="#C7402E" />}
          {error || 'PNG, JPG, or PDF · up to 10 MB'}
        </div>
      </div>
      }

      <input ref={inputRef} type="file" accept=".png,.jpg,.jpeg,.pdf,image/png,image/jpeg,application/pdf"
      style={{ display: 'none' }} onChange={(e) => {handle(e.target.files && e.target.files[0]);e.target.value = '';}} />
    </div>);

}

/* ============================================================
   APP
   ============================================================ */
function DocUpload() {
  // demo context — wire to real applicant data
  const FIRST = 'David';
  const BIZ = 'Dave’s Coffee & Tea Corp.';

  const [voidCheck, setVoidCheck] = useState(null);
  const [voidErr, setVoidErr] = useState(null);
  const [license, setLicense] = useState(null);
  const [licErr, setLicErr] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const ready = voidCheck && license;

  return (
    <div style={S.page}>
      {/* TOP BAR */}
      <div style={{ background: V.white, borderBottom: `1px solid ${V.border}` }}>
        <div style={S.topbar}>
          <Logo />
        </div>
      </div>

      <div style={{ ...S.shell, paddingTop: 28 }}>
        <h1 style={S.title}>Almost there, {FIRST} — two quick documents.</h1>
        <p style={{ fontSize: 15, color: V.navy, lineHeight: 1.55, marginTop: 12, marginBottom: 36 }}>
          To finalize your offer for {BIZ}, please upload a <strong style={{ color: V.navy, fontWeight: 600 }}>void check</strong> and a <strong style={{ color: V.navy, fontWeight: 600 }}>driver’s license</strong>. Your Fundwell representative needs both to move forward.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <Dropzone label="Void Check" file={voidCheck} error={voidErr}
          onFile={(f, e) => {setVoidCheck(f);setVoidErr(e);setSubmitted(false);}}
          onClear={() => {setVoidCheck(null);setVoidErr(null);}} />
          <Dropzone label="Driver’s License" file={license} error={licErr}
          onFile={(f, e) => {setLicense(f);setLicErr(e);setSubmitted(false);}}
          onClear={() => {setLicense(null);setLicErr(null);}} />
        </div>

        {/* SUBMIT */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginTop: 28 }}>
          {submitted &&
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 500, color: V.green }}>
            <Icon name="check" size={16} color={V.green} stroke={2.6} /> Documents submitted — your rep will be in touch.
          </span>
          }
          <button onClick={() => ready && setSubmitted(true)} disabled={!ready}
          className={ready ? 'fw-blue' : undefined}
          style={{ ...S.pill, padding: '17px 56px', fontSize: 17, background: ready ? V.blue : '#C7CDD4', color: V.white, cursor: ready ? 'pointer' : 'not-allowed' }}>
            Submit Documents
          </button>
          {!ready && !submitted &&
          <div style={{ fontSize: 13, color: V.muted }}>Upload both documents to submit.</div>
          }
        </div>

        {/* FOOTER */}
        <div style={{ borderTop: `1px solid ${V.border}`, marginTop: 36, paddingTop: 22, fontSize: 13.5, color: V.text2 }}>
          Questions? Call your Fundwell representative at <a href="tel:8662815950" style={{ color: V.blue, fontWeight: 600, textDecoration: 'none' }}>(866) 281-5950</a>.
        </div>
      </div>
    </div>);

}