// AXclusive — invented slot game catalog + procedural cover art.
// All titles, art, and mechanics are ORIGINAL — no trademarks.

const GAME_CATALOG = [
  { id:'oracle',  title:'ORACLE',      tag:'Mystic',      rtp:'96.8%', volatility:'Hi',  hues:[280, 320], motif:'eye',   badges:['hot'],   players:1842 },
  { id:'vault',   title:'VAULT 7',     tag:'Heist',       rtp:'96.2%', volatility:'Med', hues:[40,  20],  motif:'chev',  badges:['new'],   players:1103 },
  { id:'zenith',  title:'ZENITH',      tag:'Celestial',   rtp:'97.1%', volatility:'Hi',  hues:[220, 260], motif:'star',  badges:[],        players:987  },
  { id:'cinder',  title:'CINDER CITY', tag:'Neon',        rtp:'95.9%', volatility:'Hi',  hues:[350, 30],  motif:'grid',  badges:['hot'],   players:2233 },
  { id:'koi',     title:'KOI STREAM',  tag:'Zen',         rtp:'96.5%', volatility:'Med', hues:[170, 210], motif:'wave',  badges:[],        players:512  },
  { id:'pharoah', title:'DUSK PHAROAH',tag:'Ancient',     rtp:'96.0%', volatility:'Lo',  rtpNote:'min.', hues:[40, 80], motif:'pyra',  badges:[],        players:420  },
  { id:'crown',   title:'CROWN & COIN',tag:'Classic',     rtp:'96.7%', volatility:'Med', hues:[45, 20],   motif:'crown', badges:['new'],   players:712  },
  { id:'rift',    title:'RIFT RUNNER', tag:'Arcade',      rtp:'96.3%', volatility:'Hi',  hues:[190, 290], motif:'bolt',  badges:[],        players:1544 },
  { id:'aurora',  title:'AURORA',      tag:'Nordic',      rtp:'96.9%', volatility:'Hi',  hues:[130, 180], motif:'ribbon',badges:['hot'],   players:1890 },
  { id:'midas',   title:'MIDAS TOUCH', tag:'Mythic',      rtp:'97.3%', volatility:'Hi',  hues:[40, 50],   motif:'hand',  badges:['jackpot'], players:3120 },
  { id:'velvet',  title:'VELVET ROOM', tag:'Lounge',      rtp:'96.4%', volatility:'Lo',  hues:[340, 10],  motif:'diam',  badges:[],        players:240  },
  { id:'abyss',   title:'ABYSSAL',     tag:'Deep',        rtp:'95.8%', volatility:'Hi',  hues:[220, 250], motif:'tri',   badges:[],        players:660  },
];

const LIVE_CATALOG = [
  { id:'b1', title:'BLACKJACK · VIP',   dealer:'Maya',   seats:'3/7',  min:50,   max:5000,  motif:'card',  badges:['live'] },
  { id:'r1', title:'ROULETTE · LUX',    dealer:'Oren',   seats:'12',   min:1,    max:10000, motif:'dice',  badges:['live'] },
  { id:'b2', title:'BACCARAT · SQUEEZE',dealer:'Yuki',   seats:'6/8',  min:25,   max:2500,  motif:'diam',  badges:['live'] },
  { id:'g1', title:'CRASH · PRIME',     dealer:'—',      seats:'184',  min:.10,  max:1000,  motif:'bolt',  badges:['live'] },
];

// ── Procedural cover generator ─────────────────────────────────
// Deterministic, based on id + hues + motif. No external assets.
const GameCover = ({ game, size = 'md', corner = AX.r.md }) => {
  const dims = {
    sm: { w: 104, h: 132 },
    md: { w: 150, h: 195 },
    lg: { w: 200, h: 260 },
    hero:{ w: 420, h: 260 },
    wide:{ w: 280, h: 160 },
  }[size];
  const [h1, h2] = game.hues;
  const bg = `radial-gradient(130% 90% at 20% 10%, oklch(0.55 0.18 ${h1}) 0%, oklch(0.25 0.12 ${h2}) 45%, #0a0a0a 100%)`;

  // Motif SVGs drawn inline — abstract, no copyrighted symbols.
  const motifs = {
    eye:   (<g opacity=".85"><ellipse cx="50" cy="50" rx="36" ry="18" fill="none" stroke="currentColor" strokeWidth="1.2"/><circle cx="50" cy="50" r="10" fill="currentColor"/><circle cx="50" cy="50" r="3" fill="#000"/></g>),
    chev:  (<g opacity=".8"><path d="M20 40l30-18 30 18M20 55l30-18 30 18M20 70l30-18 30 18" stroke="currentColor" strokeWidth="1.4" fill="none"/></g>),
    star:  (<g opacity=".9"><path d="M50 18l6 20 20 2-16 12 6 20-16-12-16 12 6-20-16-12 20-2z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity=".3"/></g>),
    grid:  (<g opacity=".55">{Array.from({length:8}).map((_,i)=>(<line key={i} x1={i*14} y1="0" x2={i*14} y2="100" stroke="currentColor" strokeWidth=".6"/>))}{Array.from({length:8}).map((_,i)=>(<line key={'h'+i} x1="0" y1={i*14} x2="100" y2={i*14} stroke="currentColor" strokeWidth=".6"/>))}</g>),
    wave:  (<g opacity=".75"><path d="M0 60 Q25 40 50 60 T100 60" stroke="currentColor" fill="none" strokeWidth="1.5"/><path d="M0 72 Q25 52 50 72 T100 72" stroke="currentColor" fill="none" strokeWidth="1"/><path d="M0 48 Q25 28 50 48 T100 48" stroke="currentColor" fill="none" strokeWidth="1"/></g>),
    pyra:  (<g opacity=".85"><path d="M50 22L82 78H18z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity=".18"/><path d="M50 22L82 78M50 22L18 78M35 55h30" stroke="currentColor" strokeWidth=".9"/></g>),
    crown: (<g opacity=".9"><path d="M22 62L28 32l12 16 10-22 10 22 12-16 6 30z" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity=".22"/><circle cx="28" cy="32" r="2.5" fill="currentColor"/><circle cx="50" cy="26" r="2.5" fill="currentColor"/><circle cx="72" cy="32" r="2.5" fill="currentColor"/></g>),
    bolt:  (<g opacity=".9"><path d="M56 20L30 54h14l-6 28 28-38H50l6-24z" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity=".3"/></g>),
    ribbon:(<g opacity=".8"><path d="M0 55 Q20 35 40 55 T80 55 T120 55" stroke="currentColor" fill="none" strokeWidth="6" strokeLinecap="round"/><path d="M0 65 Q20 85 40 65 T80 65 T120 65" stroke="currentColor" fill="none" strokeWidth="3" opacity=".5"/></g>),
    hand:  (<g opacity=".85"><path d="M35 30v30M43 26v38M51 30v34M59 34v28" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/><path d="M31 60 h32 a6 6 0 006-6 v-4 h-44 v4 a6 6 0 006 6z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity=".25"/></g>),
    diam:  (<g opacity=".85"><path d="M50 22L78 50L50 78L22 50z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity=".2"/><path d="M22 50h56M50 22v56M35 35l30 30M65 35L35 65" stroke="currentColor" strokeWidth=".6"/></g>),
    tri:   (<g opacity=".8"><path d="M50 24L80 76H20z" stroke="currentColor" strokeWidth="1.1" fill="none"/><path d="M50 40L66 68H34z" stroke="currentColor" strokeWidth="1.1" fill="none"/><path d="M50 52L58 66H42z" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity=".4"/></g>),
    card:  (<g opacity=".9"><rect x="28" y="22" width="30" height="42" rx="3" fill="#111" stroke="currentColor" strokeWidth="1"/><rect x="40" y="32" width="30" height="42" rx="3" fill="#111" stroke="currentColor" strokeWidth="1"/><text x="55" y="58" fontFamily="Anton" fontSize="22" fill="currentColor" textAnchor="middle">A</text></g>),
    dice:  (<g opacity=".9"><circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="1.4"/><g>{[0,60,120,180,240,300].map((a,i)=>(<line key={i} x1={50+Math.cos(a*Math.PI/180)*14} y1={50+Math.sin(a*Math.PI/180)*14} x2={50+Math.cos(a*Math.PI/180)*28} y2={50+Math.sin(a*Math.PI/180)*28} stroke="currentColor" strokeWidth="1"/>))}</g><circle cx="50" cy="50" r="4" fill="currentColor"/></g>),
  };
  const MotifSVG = motifs[game.motif] || motifs.diam;
  return (
    <div style={{
      width: dims.w, height: dims.h, borderRadius: corner, overflow:'hidden',
      position:'relative', background: bg, flexShrink: 0,
      boxShadow:'inset 0 0 30px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.08)',
    }}>
      {/* motif */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ position:'absolute', inset:0, color:'rgba(255,255,255,.85)' }}>
        {MotifSVG}
      </svg>
      {/* scanline texture */}
      <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(0deg, rgba(255,255,255,.03) 0 1px, transparent 1px 4px)', mixBlendMode:'overlay' }}/>
      {/* vignette */}
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 80% at 50% 120%, rgba(0,0,0,.8), transparent 60%)' }}/>
      {/* title block */}
      <div style={{ position:'absolute', left: 10, right: 10, bottom: 10 }}>
        <div style={{ fontFamily: AX.display, fontSize: size==='hero'? 38 : size==='lg'? 26 : size==='sm'? 15 : 20, color:'#fff', letterSpacing:'.04em', lineHeight:1, textShadow:'0 2px 10px rgba(0,0,0,.6)' }}>
          {game.title}
        </div>
        <div style={{ fontFamily: AX.body, fontSize: size==='sm'? 8.5 : 10, color:'rgba(255,255,255,.7)', letterSpacing:'.18em', marginTop: 4, textTransform:'uppercase', fontWeight:600 }}>
          {game.tag} · RTP {game.rtp}
        </div>
      </div>
      {/* badges */}
      {game.badges?.length > 0 && (
        <div style={{ position:'absolute', top: 8, left: 8, display:'flex', gap: 4 }}>
          {game.badges.map((b) => (
            <span key={b} style={{
              fontFamily: AX.body, fontSize: 8.5, fontWeight: 800, letterSpacing:'.16em',
              padding: '3px 6px', borderRadius: 3, textTransform:'uppercase',
              background: b==='hot' ? 'linear-gradient(135deg,#F04152,#FFB84A)' :
                          b==='new' ? 'rgba(61,214,140,.9)' :
                          b==='jackpot' ? 'linear-gradient(135deg,#FFE08A,#E8B94B)' :
                          'rgba(255,255,255,.9)',
              color: b==='new' ? '#04160B' : '#1A1205',
            }}>{b}</span>
          ))}
        </div>
      )}
    </div>
  );
};

// Tile wrapper — shows hover Play overlay
const GameTile = ({ game, size='md', onPlay }) => {
  const pal = useAXPalette();
  const intensity = window.AX_TWEAKS?.glowIntensity || 'medium';
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onPlay && onPlay(game)}
      className="ax-tile"
      style={{
        position:'relative', cursor:'pointer',
        borderRadius: AX.r.md, flexShrink: 0,
        boxShadow: hover ? axGlow(pal.glow, intensity) : '0 6px 18px rgba(0,0,0,.4)',
      }}>
      <GameCover game={game} size={size}/>
      {/* hover play overlay */}
      <div style={{
        position:'absolute', inset:0, borderRadius: AX.r.md, overflow:'hidden', pointerEvents:'none',
      }}>
        <div style={{
          position:'absolute', left:0, right:0, bottom: 0,
          height: hover ? '100%' : '0',
          background: 'linear-gradient(180deg, rgba(5,5,5,0) 0%, rgba(5,5,5,.75) 60%)',
          transition: `height ${AX.dur.base}ms ${AX.ease.out}`,
        }}/>
        <div style={{
          position:'absolute', left: 0, right: 0, bottom: hover ? 14 : -40,
          display:'flex', justifyContent:'center',
          transition: `bottom ${AX.dur.base}ms ${AX.ease.out}`, opacity: hover ? 1 : 0,
        }}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap: 6,
            padding: '6px 14px', borderRadius: 999,
            background: pal.gradient, color: pal.textOnPrimary,
            fontFamily: AX.display, fontSize: 11, letterSpacing:'.2em', textTransform:'uppercase',
          }}>
            <Icon name="play" size={10} color={pal.textOnPrimary}/>
            Play Now
          </div>
        </div>
      </div>
    </div>
  );
};

// Horizontal scroll rail
const GameRail = ({ title, games, icon, size='md', cta }) => (
  <section style={{ marginBottom: 28 }}>
    <header style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 14 }}>
      <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
        {icon && <Icon name={icon} size={18} color={AX.palettes.gold.primaryHi}/>}
        <h3 style={{ margin:0, fontFamily: AX.display, fontSize: 20, letterSpacing:'.08em', color: AX.bone, textTransform:'uppercase' }}>{title}</h3>
        <span style={{ fontFamily: AX.body, fontSize: 11, color: AX.muted, fontWeight: 600 }}>{games.length} games</span>
      </div>
      {cta && <div style={{ fontFamily: AX.body, fontSize: 11, color: AX.silver, letterSpacing:'.12em', textTransform:'uppercase', cursor:'pointer' }}>{cta} →</div>}
    </header>
    <div className="ax-scroll" style={{ display:'flex', gap: 12, overflowX:'auto', paddingBottom: 6 }}>
      {games.map((g, i) => (
        <div key={g.id} className="ax-enter" style={{ animationDelay: `${i * 50}ms` }}>
          <GameTile game={g} size={size}/>
        </div>
      ))}
    </div>
  </section>
);

Object.assign(window, { GAME_CATALOG, LIVE_CATALOG, GameCover, GameTile, GameRail });
