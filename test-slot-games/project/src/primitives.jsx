// AXclusive — shared primitives (Logo, Button, Input, Chip, Icon, Avatar, Badge)

const AXLogo = ({ size = 20, mono = false }) => {
  const pal = useAXPalette();
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap: size*0.32 }}>
      <div style={{
        width: size*1.4, height: size*1.4, borderRadius: size*0.35,
        background: mono ? AX.pearl : pal.gradient,
        display:'grid', placeItems:'center',
        boxShadow: mono ? 'none' : `0 0 ${size}px rgba(${pal.glow},.45)`,
        position:'relative', overflow:'hidden',
      }}>
        <div style={{
          fontFamily: AX.display, fontSize: size*0.9,
          color: mono ? AX.obsidian : pal.textOnPrimary,
          letterSpacing:'.02em', lineHeight: 1,
        }}>AX</div>
      </div>
      <div style={{ fontFamily: AX.display, fontSize: size*1.15, letterSpacing:'.08em', color: AX.bone }}>
        AXCLUSIVE
      </div>
    </div>
  );
};

// Minimal line icons drawn as SVG so we never ship glyph-slop.
const Icon = ({ name, size = 18, color = 'currentColor', stroke = 1.6 }) => {
  const paths = {
    home:     <><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></>,
    flame:    <><path d="M12 3c1 3 5 4 5 9a5 5 0 11-10 0c0-2 1-4 2-5 1 2 3 1 3-4z"/></>,
    chip:     <><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h10M7 14h6"/></>,
    wallet:   <><path d="M3 7h15a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/><path d="M3 7l14-3v3"/><circle cx="17" cy="13" r="1.2"/></>,
    user:     <><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 5-6 8-6s7 2 8 6"/></>,
    search:   <><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>,
    filter:   <><path d="M4 5h16M6 12h12M10 19h4"/></>,
    chevL:    <><path d="M15 18l-6-6 6-6"/></>,
    chevR:    <><path d="M9 6l6 6-6 6"/></>,
    chevD:    <><path d="M6 9l6 6 6-6"/></>,
    menu:     <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close:    <><path d="M6 6l12 12M18 6L6 18"/></>,
    bell:     <><path d="M6 16V11a6 6 0 1112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/></>,
    play:     <><path d="M7 5l12 7-12 7z" fill={color} stroke="none"/></>,
    heart:    <><path d="M12 20s-7-4.5-7-10a4 4 0 017-2 4 4 0 017 2c0 5.5-7 10-7 10z"/></>,
    star:     <><path d="M12 3l2.7 5.6 6.3.9-4.5 4.4 1.1 6.1L12 17l-5.6 3 1.1-6.1L3 9.5l6.3-.9z"/></>,
    live:     <><circle cx="12" cy="12" r="3" fill={color} stroke="none"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="10"/></>,
    dice:     <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.2" fill={color} stroke="none"/><circle cx="16" cy="16" r="1.2" fill={color} stroke="none"/><circle cx="16" cy="8" r="1.2" fill={color} stroke="none"/><circle cx="8" cy="16" r="1.2" fill={color} stroke="none"/><circle cx="12" cy="12" r="1.2" fill={color} stroke="none"/></>,
    card:     <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/></>,
    gift:     <><rect x="3" y="8" width="18" height="5"/><rect x="5" y="13" width="14" height="8" rx="1"/><path d="M12 8v13M8 8c-2-2 0-5 2-4s2 4 2 4-2 0-4 0zM16 8c2-2 0-5-2-4s-2 4-2 4 2 0 4 0z"/></>,
    trophy:   <><path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M16 6h3v2a3 3 0 01-3 3M8 6H5v2a3 3 0 003 3"/><path d="M10 13v3h4v-3M8 20h8"/></>,
    check:    <><path d="M5 12l5 5 9-10"/></>,
    lock:     <><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 118 0v3"/></>,
    eye:      <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
    promo:    <><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="8" cy="8" r="1.5"/></>,
    diamond:  <><path d="M12 3l9 7-9 11L3 10z"/><path d="M3 10h18M9 10l3-7 3 7M9 10l3 11 3-11"/></>,
    bolt:     <><path d="M13 3L5 13h6l-1 8 8-10h-6z" fill={color} stroke="none"/></>,
    plus:     <><path d="M12 5v14M5 12h14"/></>,
    minus:    <><path d="M5 12h14"/></>,
    trend:    <><path d="M3 17l6-6 4 4 8-10"/><path d="M14 5h7v7"/></>,
    clock:    <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    support:  <><path d="M4 14v-2a8 8 0 1116 0v2"/><rect x="2" y="13" width="4" height="7" rx="1"/><rect x="18" y="13" width="4" height="7" rx="1"/></>,
    mail:     <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/></>,
    shield:   <><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {paths[name] || null}
    </svg>
  );
};

const AXButton = ({ variant = 'primary', size = 'md', children, icon, onClick, pulse = false, style = {}, fullWidth = false, disabled = false }) => {
  const pal = useAXPalette();
  const intensity = window.AX_TWEAKS?.glowIntensity || 'medium';
  const sizes = {
    sm: { h: 32, px: 12, fs: 12, gap: 6 },
    md: { h: 40, px: 16, fs: 13, gap: 8 },
    lg: { h: 48, px: 22, fs: 14, gap: 10 },
    xl: { h: 56, px: 28, fs: 16, gap: 12 },
  }[size];
  const base = {
    height: sizes.h, padding: `0 ${sizes.px}px`, borderRadius: AX.r.md,
    border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    display:'inline-flex', alignItems:'center', justifyContent:'center', gap: sizes.gap,
    fontFamily: AX.display, fontSize: sizes.fs, letterSpacing: '.12em', textTransform:'uppercase',
    width: fullWidth ? '100%' : 'auto', opacity: disabled ? .4 : 1,
    transition: `all ${AX.dur.fast}ms ${AX.ease.out}`,
    '--ax-glow': pal.glow,
  };
  const variants = {
    primary: {
      ...base,
      background: pal.gradient,
      color: pal.textOnPrimary,
      boxShadow: axGlow(pal.glow, intensity),
    },
    secondary: {
      ...base,
      background: 'rgba(255,255,255,.06)', color: AX.bone,
      border: '1px solid rgba(255,255,255,.12)',
    },
    ghost: {
      ...base, background: 'transparent', color: AX.pearl,
      border: '1px solid rgba(255,255,255,.08)',
    },
    danger: {
      ...base, background: 'rgba(240,65,82,.15)', color: '#FF8593',
      border: '1px solid rgba(240,65,82,.4)',
    },
  };
  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={pulse && variant === 'primary' ? 'ax-pulse' : ''}
      style={{ ...variants[variant], ...style }}
    >
      {icon && <Icon name={icon} size={sizes.fs + 2} />}
      {children}
    </button>
  );
};

const AXInput = ({ label, icon, value, onChange, placeholder, type='text', error, hint, right }) => {
  const pal = useAXPalette();
  const [focused, setFocused] = React.useState(false);
  return (
    <label style={{ display:'block', width:'100%' }}>
      {label && <div style={{ fontSize: 11, color: AX.silver, textTransform:'uppercase', letterSpacing:'.14em', marginBottom: 8, fontWeight:600 }}>{label}</div>}
      <div style={{
        display:'flex', alignItems:'center', gap: 10,
        height: 48, padding: '0 14px',
        background: AX.coal,
        border: `1px solid ${error ? 'rgba(240,65,82,.55)' : focused ? `rgba(${pal.glow},.55)` : 'rgba(255,255,255,.08)'}`,
        borderRadius: AX.r.md, transition: `border-color ${AX.dur.fast}ms ${AX.ease.out}`,
        boxShadow: focused ? `0 0 0 3px rgba(${pal.glow},.12)` : 'none',
      }}>
        {icon && <Icon name={icon} size={16} color={AX.silver} />}
        <input
          type={type} value={value ?? ''} placeholder={placeholder}
          onChange={(e) => onChange && onChange(e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            flex:1, background:'transparent', border:'none', outline:'none',
            color: AX.bone, fontFamily: AX.body, fontSize: 14,
          }}
        />
        {right}
      </div>
      {(hint || error) && (
        <div style={{ fontSize: 11, color: error ? '#FF8593' : AX.muted, marginTop: 6, fontFamily: AX.body }}>
          {error || hint}
        </div>
      )}
    </label>
  );
};

const Chip = ({ active, children, icon, onClick, size='md' }) => {
  const pal = useAXPalette();
  const pad = size === 'sm' ? '0 10px' : '0 14px';
  const h = size === 'sm' ? 28 : 34;
  return (
    <button onClick={onClick} style={{
      height: h, padding: pad, display:'inline-flex', alignItems:'center', gap: 6,
      background: active ? `rgba(${pal.glow},.14)` : 'rgba(255,255,255,.04)',
      color: active ? pal.primaryHi : AX.pearl,
      border: `1px solid ${active ? `rgba(${pal.glow},.5)` : 'rgba(255,255,255,.08)'}`,
      borderRadius: AX.r.pill, cursor:'pointer',
      fontFamily: AX.body, fontSize: size === 'sm' ? 11 : 12, fontWeight: 600, letterSpacing:'.04em',
      transition: `all ${AX.dur.fast}ms ${AX.ease.out}`,
      whiteSpace:'nowrap',
    }}>
      {icon && <Icon name={icon} size={13} />}
      {children}
    </button>
  );
};

const Badge = ({ tone='gold', children, small }) => {
  const pal = useAXPalette();
  const tones = {
    gold:   { bg: `rgba(${pal.glow},.18)`, fg: pal.primaryHi, br: `rgba(${pal.glow},.4)` },
    live:   { bg: 'rgba(240,65,82,.18)', fg: '#FF8593', br: 'rgba(240,65,82,.4)' },
    new:    { bg: 'rgba(61,214,140,.15)', fg: '#8FF0B8', br: 'rgba(61,214,140,.4)' },
    hot:    { bg: 'rgba(255,184,74,.15)', fg: '#FFD27A', br: 'rgba(255,184,74,.4)' },
    slate:  { bg: 'rgba(255,255,255,.06)', fg: AX.pearl, br: 'rgba(255,255,255,.1)' },
  }[tone];
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap: 4,
      height: small ? 18 : 22, padding: small ? '0 6px' : '0 8px',
      background: tones.bg, color: tones.fg, border: `1px solid ${tones.br}`,
      borderRadius: AX.r.xs, fontFamily: AX.body,
      fontSize: small ? 9 : 10, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase',
    }}>
      {tone === 'live' && <span style={{ width:5, height:5, borderRadius:999, background:'#FF5566', boxShadow:'0 0 6px #FF5566' }}/>}
      {children}
    </span>
  );
};

const Avatar = ({ size = 32, label = 'AX' }) => {
  const pal = useAXPalette();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: pal.gradient,
      display:'grid', placeItems:'center',
      fontFamily: AX.display, fontSize: size * 0.4, color: pal.textOnPrimary,
      boxShadow: `0 0 0 2px ${AX.coal}, 0 0 0 3px rgba(${pal.glow},.4)`,
      letterSpacing: '.02em',
    }}>{label}</div>
  );
};

// Segmented tabs
const Segmented = ({ options, value, onChange, size = 'md' }) => {
  const pal = useAXPalette();
  const h = size === 'sm' ? 30 : 38;
  return (
    <div style={{
      display:'inline-flex', padding: 3, gap: 2,
      background: 'rgba(0,0,0,.35)',
      border: '1px solid rgba(255,255,255,.06)',
      borderRadius: AX.r.md,
    }}>
      {options.map((o) => {
        const active = value === (o.value ?? o);
        return (
          <button key={o.value ?? o}
            onClick={() => onChange && onChange(o.value ?? o)}
            style={{
              height: h, padding: '0 14px',
              background: active ? `linear-gradient(180deg, rgba(${pal.glow},.22), rgba(${pal.glow},.08))` : 'transparent',
              color: active ? pal.primaryHi : AX.silver,
              border: 'none', cursor:'pointer',
              fontFamily: AX.body, fontSize: size==='sm'? 11 : 12, fontWeight: 700,
              letterSpacing: '.12em', textTransform:'uppercase',
              borderRadius: AX.r.sm,
              transition: `color ${AX.dur.fast}ms`,
            }}>
            {o.label ?? o}
          </button>
        );
      })}
    </div>
  );
};

// A generic panel / section card
const Panel = ({ title, right, children, style = {}, padding = 20 }) => (
  <section style={{
    background: AX.charcoal,
    border: '1px solid rgba(255,255,255,.06)',
    borderRadius: AX.r.lg,
    overflow:'hidden',
    ...style,
  }}>
    {title && (
      <header style={{
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding: `${padding*0.6}px ${padding}px`,
        borderBottom: '1px solid rgba(255,255,255,.06)',
      }}>
        <div style={{ fontFamily: AX.display, fontSize: 14, letterSpacing:'.14em', color: AX.bone, textTransform:'uppercase' }}>{title}</div>
        {right}
      </header>
    )}
    <div style={{ padding }}>{children}</div>
  </section>
);

// Amount formatter
const fmt = (n, digits) => {
  const d = digits === undefined ? (Number.isInteger(n) ? 0 : 2) : digits;
  return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
};

Object.assign(window, { AXLogo, Icon, AXButton, AXInput, Chip, Badge, Avatar, Segmented, Panel, fmt });
