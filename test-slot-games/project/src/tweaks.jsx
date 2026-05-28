// AXclusive — Tweaks panel + edit-mode protocol wiring

const TweaksPanel = ({ visible, onClose }) => {
  const [accent, setAccent] = React.useState(() => window.AX_TWEAKS.accent);
  const [glow, setGlow] = React.useState(() => window.AX_TWEAKS.glowIntensity);
  const [density, setDensity] = React.useState(() => window.AX_TWEAKS.cardDensity);

  const apply = (key, val) => {
    window.AX_TWEAKS[key] = val;
    window.postMessage({ type:'__edit_mode_apply', edits: { [key]: val } }, '*');
    try { window.parent.postMessage({ type:'__edit_mode_set_keys', edits: { [key]: val } }, '*'); } catch(e) {}
  };

  if (!visible) return null;
  const pal = AX.palettes[accent];

  return (
    <div style={{
      position:'fixed', bottom: 20, right: 20, zIndex: 9999,
      width: 300, padding: 18, borderRadius: 14,
      background:'rgba(15,15,15,.94)', backdropFilter:'blur(18px)',
      border:'1px solid rgba(255,255,255,.1)',
      boxShadow:'0 20px 60px rgba(0,0,0,.6)',
      fontFamily: AX.body, color: AX.bone,
    }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 14 }}>
        <div style={{ fontFamily: AX.display, fontSize: 16, letterSpacing:'.14em' }}>TWEAKS</div>
        <button onClick={onClose} style={{ background:'none', border:'none', color: AX.silver, cursor:'pointer' }}><Icon name="close" size={16}/></button>
      </div>

      <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase', marginBottom: 8 }}>Accent Palette</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 6, marginBottom: 14 }}>
        {Object.entries(AX.palettes).map(([k, p]) => (
          <button key={k} onClick={() => { setAccent(k); apply('accent', k); }}
            style={{
              padding: '8px 10px', borderRadius: 8,
              background: accent===k ? 'rgba(255,255,255,.08)' : 'transparent',
              border: accent===k ? `1px solid ${p.primary}` : '1px solid rgba(255,255,255,.08)',
              color: AX.bone, cursor:'pointer', fontSize: 11, textAlign:'left',
              display:'flex', alignItems:'center', gap: 8,
            }}>
            <div style={{ width: 14, height: 14, borderRadius:'50%', background: p.gradient, boxShadow:`0 0 8px ${p.primary}` }}/>
            {p.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase', marginBottom: 8 }}>Glow Intensity</div>
      <div style={{ display:'flex', gap: 4, marginBottom: 14 }}>
        {['off','subtle','medium','intense'].map((g) => (
          <button key={g} onClick={() => { setGlow(g); apply('glowIntensity', g); }}
            style={{
              flex:1, height: 30, fontSize: 10, letterSpacing:'.1em', textTransform:'uppercase', fontWeight: 700,
              background: glow===g ? `rgba(${pal.glow},.2)` : 'rgba(255,255,255,.04)',
              color: glow===g ? pal.primaryHi : AX.silver,
              border: glow===g ? `1px solid rgba(${pal.glow},.5)` : '1px solid rgba(255,255,255,.06)',
              borderRadius: 6, cursor:'pointer',
            }}>{g}</button>
        ))}
      </div>

      <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase', marginBottom: 8 }}>Density</div>
      <div style={{ display:'flex', gap: 4 }}>
        {['compact','comfortable','spacious'].map((d) => (
          <button key={d} onClick={() => { setDensity(d); apply('cardDensity', d); }}
            style={{
              flex:1, height: 30, fontSize: 10, letterSpacing:'.1em', textTransform:'uppercase', fontWeight: 700,
              background: density===d ? `rgba(${pal.glow},.2)` : 'rgba(255,255,255,.04)',
              color: density===d ? pal.primaryHi : AX.silver,
              border: density===d ? `1px solid rgba(${pal.glow},.5)` : '1px solid rgba(255,255,255,.06)',
              borderRadius: 6, cursor:'pointer',
            }}>{d}</button>
        ))}
      </div>
    </div>
  );
};

function useEditMode() {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__activate_edit_mode') setOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    try { window.parent.postMessage({ type:'__edit_mode_available' }, '*'); } catch(e) {}
    return () => window.removeEventListener('message', onMsg);
  }, []);
  return { open, setOpen };
}

Object.assign(window, { TweaksPanel, useEditMode });
