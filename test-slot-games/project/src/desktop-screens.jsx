// AXclusive — Desktop (1440) lobby, deposit, game launch, jackpot overlays.
// Each screen is a self-contained 1440×900 component that reads flow state
// from props and dispatches navigation via setFlow.

const DESKTOP_W = 1440;
const DESKTOP_H = 900;

// ─── Shared chrome ─────────────────────────────────────────────
const DesktopSidebar = ({ active, setActive }) => {
  const pal = useAXPalette();
  const items = [
    { id:'lobby',   label:'Lobby',     icon:'home' },
    { id:'slots',   label:'Slots',     icon:'flame' },
    { id:'live',    label:'Live Casino', icon:'live' },
    { id:'table',   label:'Table Games', icon:'dice' },
    { id:'crash',   label:'Crash & Originals', icon:'bolt' },
    { id:'promos',  label:'Promotions', icon:'gift' },
    { id:'tourn',   label:'Tournaments', icon:'trophy' },
    { id:'vip',     label:'VIP Club',   icon:'diamond' },
  ];
  const secondary = [
    { id:'history', label:'History', icon:'clock' },
    { id:'support', label:'Support', icon:'support' },
  ];
  return (
    <aside style={{
      width: 260, flexShrink: 0, padding: '22px 16px',
      background: 'linear-gradient(180deg, #0B0B0B 0%, #070707 100%)',
      borderRight: '1px solid rgba(255,255,255,.05)',
      display:'flex', flexDirection:'column', gap: 22,
    }}>
      <div style={{ padding: '4px 8px' }}>
        <AXLogo size={18}/>
      </div>
      <div>
        <div style={{ fontSize: 10, color: AX.muted, fontWeight:700, letterSpacing:'.2em', padding:'0 12px 10px', textTransform:'uppercase' }}>Play</div>
        {items.map((it) => {
          const isActive = active === it.id;
          return (
            <button key={it.id} onClick={() => setActive(it.id)}
              style={{
                display:'flex', alignItems:'center', gap: 12, width:'100%', padding:'10px 12px',
                background: isActive ? `linear-gradient(90deg, rgba(${pal.glow},.15), transparent 80%)` : 'transparent',
                borderLeft: `2px solid ${isActive ? pal.primary : 'transparent'}`,
                color: isActive ? pal.primaryHi : AX.pearl,
                border:'none', cursor:'pointer',
                fontFamily: AX.body, fontSize: 13, fontWeight: isActive ? 600 : 500,
                transition: 'all .15s', textAlign:'left',
              }}>
              <Icon name={it.icon} size={17} color={isActive ? pal.primary : AX.silver}/>
              {it.label}
              {it.id==='promos' && <span style={{ marginLeft:'auto', fontSize:9, fontWeight:800, padding:'2px 6px', background:'rgba(240,65,82,.2)', color:'#FF8593', borderRadius:3, letterSpacing:'.1em' }}>3</span>}
            </button>
          );
        })}
      </div>
      <div>
        <div style={{ fontSize: 10, color: AX.muted, fontWeight:700, letterSpacing:'.2em', padding:'0 12px 10px', textTransform:'uppercase' }}>Account</div>
        {secondary.map((it) => (
          <button key={it.id}
            style={{
              display:'flex', alignItems:'center', gap: 12, width:'100%', padding:'9px 12px',
              background:'transparent', color: AX.silver, border:'none', cursor:'pointer',
              fontFamily: AX.body, fontSize: 12, textAlign:'left',
            }}>
            <Icon name={it.icon} size={15}/>
            {it.label}
          </button>
        ))}
      </div>
      <div style={{ marginTop:'auto', padding: 14, borderRadius: AX.r.md, background: AX.coal, border:'1px solid rgba(255,255,255,.05)' }}>
        <div style={{ display:'flex', gap: 8, alignItems:'center', marginBottom: 8 }}>
          <Icon name="shield" size={14} color={AX.palettes.emerald.primary}/>
          <div style={{ fontSize: 11, fontWeight:700, color: AX.pearl, letterSpacing:'.1em', textTransform:'uppercase' }}>Responsible Play</div>
        </div>
        <div style={{ fontSize: 11, color: AX.silver, lineHeight: 1.5 }}>You've played 1h 24m today. Set a limit.</div>
        <button style={{ marginTop: 10, fontSize: 10, color: pal.primaryHi, background:'transparent', border:'none', cursor:'pointer', padding:0, fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase' }}>Set limit →</button>
      </div>
    </aside>
  );
};

const DesktopTopBar = ({ user, onDeposit, onLogin }) => {
  const pal = useAXPalette();
  return (
    <header style={{
      height: 64, display:'flex', alignItems:'center', gap: 16, padding: '0 24px',
      borderBottom:'1px solid rgba(255,255,255,.05)',
      background: 'rgba(11,11,11,.6)', backdropFilter:'blur(14px)',
    }}>
      <div style={{ flex:1, maxWidth: 480, position:'relative' }}>
        <div style={{ position:'absolute', left: 14, top: 13, pointerEvents:'none' }}><Icon name="search" size={16} color={AX.muted}/></div>
        <input placeholder="Search 1,200+ games, providers, tournaments…" style={{
          width:'100%', height: 42, padding:'0 16px 0 44px',
          background: AX.coal, border:'1px solid rgba(255,255,255,.06)',
          borderRadius: AX.r.md, color: AX.bone, fontSize: 13, fontFamily: AX.body, outline:'none',
        }}/>
        <div style={{ position:'absolute', right: 12, top: 11, display:'flex', gap: 4 }}>
          <kbd style={{ fontSize: 10, padding:'3px 6px', background:'rgba(255,255,255,.05)', border:'1px solid rgba(255,255,255,.08)', borderRadius: 4, color: AX.silver, fontFamily: AX.mono }}>⌘K</kbd>
        </div>
      </div>
      <div style={{ flex: 1 }}/>
      {user ? (
        <>
          <div style={{ display:'flex', alignItems:'center', gap: 10, padding: '0 14px', height: 40, background: AX.coal, borderRadius: AX.r.md, border:'1px solid rgba(255,255,255,.06)' }}>
            <Icon name="wallet" size={14} color={pal.primary}/>
            <div style={{ fontFamily: AX.mono, fontSize: 13, color: AX.bone, fontWeight:600 }}>${fmt(user.balance)}</div>
            <div style={{ width: 1, height: 16, background:'rgba(255,255,255,.1)' }}/>
            <button onClick={onDeposit} style={{
              background: pal.gradient, color: pal.textOnPrimary,
              height: 26, padding:'0 12px', border:'none', borderRadius: AX.r.sm,
              fontFamily: AX.display, fontSize: 11, letterSpacing:'.14em', cursor:'pointer',
              boxShadow: `0 0 14px rgba(${pal.glow},.35)`,
            }}>+ DEPOSIT</button>
          </div>
          <button style={{ width: 40, height: 40, borderRadius: AX.r.md, background: AX.coal, border:'1px solid rgba(255,255,255,.06)', display:'grid', placeItems:'center', cursor:'pointer', position:'relative' }}>
            <Icon name="bell" size={16} color={AX.pearl}/>
            <span style={{ position:'absolute', top: 8, right: 8, width: 7, height: 7, borderRadius:999, background:'#F04152', boxShadow:'0 0 6px #F04152' }}/>
          </button>
          <Avatar size={36} label="J"/>
        </>
      ) : (
        <>
          <AXButton variant="secondary" size="md" onClick={onLogin}>Log In</AXButton>
          <AXButton variant="primary" size="md" pulse icon="bolt" onClick={onLogin}>Join Now</AXButton>
        </>
      )}
    </header>
  );
};

// Jackpot ticker bar
const JackpotTicker = () => {
  const pal = useAXPalette();
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => { const i = setInterval(() => setTick((t) => t + 1), 900); return () => clearInterval(i); }, []);
  const jackpots = [
    { name:'MIDAS TOUCH', amount: 1284502.33 + tick * 1.27, tier:'MEGA' },
    { name:'AURORA', amount: 48290.12 + tick * 0.43, tier:'MAJOR' },
    { name:'CINDER', amount: 12440.77 + tick * 0.21, tier:'MINOR' },
  ];
  return (
    <div style={{
      padding: '14px 20px', borderRadius: AX.r.lg, marginBottom: 20,
      background:'linear-gradient(90deg, rgba(232,185,75,.08) 0%, rgba(5,5,5,0) 70%)',
      border:`1px solid rgba(${pal.glow},.2)`,
      display:'flex', alignItems:'center', gap: 24,
    }}>
      <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
        <Icon name="trophy" size={18} color={pal.primary}/>
        <div style={{ fontFamily: AX.display, fontSize: 13, letterSpacing:'.18em', color: pal.primaryHi, textTransform:'uppercase' }}>Progressive Jackpots</div>
      </div>
      <div style={{ display:'flex', gap: 28, flex: 1 }}>
        {jackpots.map((j) => (
          <div key={j.name} style={{ display:'flex', alignItems:'center', gap: 10 }}>
            <Badge tone={j.tier === 'MEGA' ? 'gold' : j.tier === 'MAJOR' ? 'hot' : 'slate'} small>{j.tier}</Badge>
            <div>
              <div style={{ fontFamily: AX.mono, fontSize: 16, fontWeight:700, color: pal.primaryHi, letterSpacing:'.02em' }}>
                ${fmt(j.amount)}
              </div>
              <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.14em', textTransform:'uppercase', marginTop:2 }}>{j.name}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 11, color: AX.silver, fontFamily: AX.mono }}>+{tick * 3} players online</div>
    </div>
  );
};

// Hero banner — animated promo
const HeroBanner = () => {
  const pal = useAXPalette();
  return (
    <div style={{
      position:'relative', height: 280, borderRadius: AX.r.xl, overflow:'hidden',
      marginBottom: 24,
      background: `
        radial-gradient(120% 120% at 100% 0%, rgba(${pal.glow},.35) 0%, transparent 50%),
        radial-gradient(120% 120% at 0% 100%, rgba(52,225,232,.2) 0%, transparent 50%),
        linear-gradient(180deg, #0E0E0E, #050505)
      `,
      border:'1px solid rgba(255,255,255,.06)',
    }}>
      {/* decorative grid */}
      <svg style={{ position:'absolute', inset: 0, opacity:.15 }} width="100%" height="100%">
        <defs>
          <pattern id="herogrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="white" strokeWidth=".5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#herogrid)"/>
      </svg>
      {/* floating coins */}
      {[0,1,2,3,4,5].map((i) => (
        <div key={i} style={{
          position:'absolute', width: 28 + i*4, height: 28 + i*4, borderRadius:'50%',
          background: pal.gradient, boxShadow: `0 0 20px rgba(${pal.glow},.6)`,
          left: `${15 + i * 12}%`, top: `${20 + (i%3)*15}%`,
          opacity: .22 + (i%3)*.1,
          animation: `ax-rise ${3 + i*.4}s ${AX.ease.inOut} ${i*.5}s infinite`,
        }}/>
      ))}
      <div style={{ position:'absolute', inset: 0, padding: 40, display:'flex', alignItems:'center' }}>
        <div style={{ maxWidth: 580 }}>
          <Badge tone="live" small>LIVE · Welcome Bonus</Badge>
          <h1 style={{
            fontFamily: AX.display, fontSize: 76, margin:'14px 0 12px', color: AX.bone,
            letterSpacing:'.01em', lineHeight: .95,
          }}>
            <span className="ax-shimmer-text" style={{ '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>300% MATCH</span>
            <div style={{ fontSize: 36, color: AX.pearl, marginTop: 4 }}>UP TO $3,000 + 300 FREE SPINS</div>
          </h1>
          <p style={{ color: AX.silver, fontSize: 13, margin:'0 0 20px', maxWidth: 460, lineHeight: 1.6 }}>
            First three deposits. No wagering on first win. Cashable after 1×.
            <span style={{ color: AX.muted, fontSize: 11 }}> · 18+. T&amp;C apply.</span>
          </p>
          <div style={{ display:'flex', gap: 10 }}>
            <AXButton variant="primary" size="lg" pulse icon="bolt">Claim Bonus</AXButton>
            <AXButton variant="ghost" size="lg">Learn more</AXButton>
          </div>
        </div>
        <div style={{ flex:1 }}/>
        {/* right-side oversize symbol */}
        <div style={{ width: 280, height: 280, position:'relative' }}>
          <div style={{
            position:'absolute', inset: 30, borderRadius:'50%',
            background: pal.gradient, filter:`blur(30px)`, opacity: .4,
          }}/>
          <svg viewBox="0 0 100 100" style={{ position:'relative', width:'100%', height:'100%' }}>
            <defs>
              <linearGradient id="coin" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor={pal.primaryHi}/>
                <stop offset="60%" stopColor={pal.primary}/>
                <stop offset="100%" stopColor={pal.primaryLo}/>
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="32" fill="url(#coin)" stroke={pal.primaryHi} strokeWidth=".6"/>
            <circle cx="50" cy="50" r="26" fill="none" stroke={pal.primaryLo} strokeWidth=".4" strokeDasharray="2 2"/>
            <text x="50" y="58" fontFamily="Anton" fontSize="26" fill={pal.textOnPrimary} textAnchor="middle" letterSpacing=".02em">AX</text>
          </svg>
        </div>
      </div>
      {/* slide dots */}
      <div style={{ position:'absolute', bottom: 20, right: 28, display:'flex', gap: 6 }}>
        {[0,1,2].map((i) => (
          <div key={i} style={{
            width: i===0 ? 22 : 6, height: 6, borderRadius: 999,
            background: i===0 ? pal.primary : 'rgba(255,255,255,.2)',
          }}/>
        ))}
      </div>
    </div>
  );
};

// Main lobby view
const DesktopLobby = ({ user, setFlow }) => {
  const pal = useAXPalette();
  const [cat, setCat] = React.useState('all');
  const [filter, setFilter] = React.useState('popular');
  const cats = ['all', 'slots', 'live', 'table', 'crash', 'new'];
  const sections = [
    { title:'Trending Now',      games: GAME_CATALOG.slice(0, 8), icon:'trend' },
    { title:'New Releases',      games: GAME_CATALOG.slice(3, 11), icon:'star' },
    { title:'Jackpot Games',     games: [GAME_CATALOG[9], GAME_CATALOG[0], GAME_CATALOG[2], GAME_CATALOG[8], GAME_CATALOG[5], GAME_CATALOG[11]], icon:'trophy' },
  ];
  return (
    <div style={{ padding: '24px 32px', overflow:'auto', height: '100%', background: AX.obsidian }}>
      <JackpotTicker/>
      <HeroBanner/>

      {/* Filter row */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 20 }}>
        <div style={{ display:'flex', gap: 6 }}>
          {cats.map((c) => <Chip key={c} active={cat===c} onClick={() => setCat(c)}>{c}</Chip>)}
        </div>
        <div style={{ display:'flex', gap: 8, alignItems:'center' }}>
          <Segmented
            size="sm"
            options={[{label:'Popular',value:'popular'},{label:'New',value:'new'},{label:'RTP',value:'rtp'}]}
            value={filter} onChange={setFilter}
          />
          <AXButton variant="ghost" size="sm" icon="filter">Filters</AXButton>
        </div>
      </div>

      {sections.map((s) => (
        <GameRail key={s.title} title={s.title} games={s.games} icon={s.icon} cta="See all"/>
      ))}

      {/* Live casino rail with different card size */}
      <section style={{ marginBottom: 28 }}>
        <header style={{ display:'flex', alignItems:'center', gap: 10, marginBottom: 14 }}>
          <Icon name="live" size={18} color="#FF5566"/>
          <h3 style={{ margin:0, fontFamily: AX.display, fontSize: 20, letterSpacing:'.08em', color: AX.bone, textTransform:'uppercase' }}>Live Casino</h3>
          <Badge tone="live" small>4 rooms live</Badge>
        </header>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 12 }}>
          {LIVE_CATALOG.map((g) => {
            const gg = { ...g, hues:[g.motif==='card'? 140 : g.motif==='dice'? 340 : g.motif==='diam'? 280 : 190, 200], rtp:'—', volatility:'—' };
            return (
              <div key={g.id} style={{ position:'relative' }}>
                <GameTile game={gg} size="wide"/>
                <div style={{ position:'absolute', top: 10, right: 10, display:'flex', alignItems:'center', gap: 4, padding:'3px 8px', borderRadius: 4, background:'rgba(0,0,0,.6)', backdropFilter:'blur(8px)' }}>
                  <div style={{ width: 6, height: 6, borderRadius:999, background:'#FF5566', boxShadow:'0 0 8px #FF5566' }}/>
                  <div style={{ fontSize: 10, color: AX.bone, fontWeight:700, letterSpacing:'.12em' }}>{g.seats} SEATS</div>
                </div>
                <div style={{ marginTop: 8, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div>
                    <div style={{ fontFamily: AX.body, fontSize: 11, color: AX.silver }}>Dealer {g.dealer}</div>
                    <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.pearl, marginTop: 2 }}>${g.min}–${fmt(g.max)}</div>
                  </div>
                  <AXButton size="sm" variant="primary">Join</AXButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <footer style={{ padding: '28px 0', marginTop: 12, borderTop:'1px solid rgba(255,255,255,.05)', color: AX.muted, fontSize: 11, display:'flex', justifyContent:'space-between' }}>
        <div>18+ · Play responsibly · Licensed under MGA / CGA · © 2026 AXclusive</div>
        <div style={{ display:'flex', gap: 16 }}>
          <span>GamStop</span><span>BeGambleAware</span><span>SSL encrypted</span>
        </div>
      </footer>
    </div>
  );
};

// Registration — Step 1 (email/pw) & Step 2 (KYC)
const DesktopRegister = ({ setFlow }) => {
  const pal = useAXPalette();
  const [step, setStep] = React.useState(1);
  const [email, setEmail] = React.useState('jordan@example.com');
  const [pw, setPw] = React.useState('••••••••');
  const [err, setErr] = React.useState(null);

  const validate = () => {
    if (!email.includes('@')) { setErr('Please enter a valid email.'); return false; }
    setErr(null); return true;
  };

  return (
    <div style={{ height:'100%', display:'grid', gridTemplateColumns:'1fr 540px', background: AX.obsidian }}>
      {/* Hero side */}
      <div style={{ position:'relative', padding: 48, display:'flex', flexDirection:'column', justifyContent:'space-between',
        background: `
          radial-gradient(80% 80% at 30% 20%, rgba(${pal.glow},.22), transparent 60%),
          radial-gradient(60% 60% at 80% 80%, rgba(52,225,232,.12), transparent 60%),
          #050505`,
        overflow:'hidden',
      }}>
        <AXLogo size={22}/>
        <div>
          <div style={{ fontFamily: AX.display, fontSize: 84, lineHeight: .9, color: AX.bone, letterSpacing:'.01em' }}>
            JOIN THE<br/>
            <span className="ax-shimmer-text" style={{ '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>INNER CIRCLE.</span>
          </div>
          <p style={{ color: AX.pearl, fontSize: 15, maxWidth: 480, marginTop: 20, lineHeight: 1.6 }}>
            1,200+ games. Instant payouts. Tier-based VIP. Your first deposit up to $3,000 matched 300%.
          </p>
          <div style={{ display:'flex', gap: 24, marginTop: 28 }}>
            {[
              {n:'24s', l:'Avg. payout'},
              {n:'97.1%', l:'Avg. RTP'},
              {n:'$8.2M', l:'Paid this week'},
            ].map((s) => (
              <div key={s.l}>
                <div style={{ fontFamily: AX.display, fontSize: 32, color: pal.primaryHi }}>{s.n}</div>
                <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase', marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ color: AX.muted, fontSize: 11, letterSpacing:'.1em' }}>LICENSED · ENCRYPTED · 18+</div>
      </div>

      {/* Form side */}
      <div style={{ background: AX.charcoal, padding: 48, display:'flex', flexDirection:'column', borderLeft:'1px solid rgba(255,255,255,.05)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 36 }}>
          <button onClick={() => setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', cursor:'pointer', color: AX.silver, display:'flex', alignItems:'center', gap: 6, fontFamily: AX.body, fontSize:12 }}>
            <Icon name="chevL" size={14}/> Back
          </button>
          <div style={{ fontSize: 11, color: AX.muted, letterSpacing:'.14em', textTransform:'uppercase' }}>Step {step} of 2</div>
        </div>

        <h2 style={{ fontFamily: AX.display, fontSize: 40, color: AX.bone, margin: 0, letterSpacing:'.02em' }}>
          {step===1 ? 'CREATE ACCOUNT' : 'VERIFY IDENTITY'}
        </h2>
        <p style={{ color: AX.silver, fontSize: 13, marginTop: 8, marginBottom: 32 }}>
          {step===1 ? 'Takes 40 seconds. Verify later.' : 'Required for withdrawals. All data encrypted.'}
        </p>

        {step === 1 ? (
          <div style={{ display:'flex', flexDirection:'column', gap: 16 }}>
            <AXInput label="Email address" icon="mail" value={email} onChange={setEmail} error={err}/>
            <AXInput label="Password" icon="lock" type="password" value={pw} onChange={setPw} hint="8+ characters · 1 number · 1 symbol"/>
            <AXInput label="Promo code (optional)" icon="promo" value="AX300" onChange={() => {}} right={<Badge tone="gold" small>+300 spins</Badge>}/>

            <label style={{ display:'flex', gap: 10, marginTop: 8, color: AX.pearl, fontSize: 12, lineHeight: 1.5, cursor:'pointer' }}>
              <div style={{ width:18, height:18, borderRadius:4, background: `rgba(${pal.glow},.15)`, border:`1px solid rgba(${pal.glow},.5)`, display:'grid', placeItems:'center', flexShrink:0 }}>
                <Icon name="check" size={12} color={pal.primaryHi}/>
              </div>
              I'm 18+ and accept the <span style={{ color: pal.primaryHi, textDecoration:'underline' }}>Terms</span> &amp; <span style={{ color: pal.primaryHi, textDecoration:'underline' }}>Privacy</span>.
            </label>

            <AXButton variant="primary" size="lg" pulse fullWidth onClick={() => validate() && setStep(2)} style={{ marginTop: 12 }}>
              Continue →
            </AXButton>

            <div style={{ display:'flex', alignItems:'center', gap: 12, margin: '8px 0', color: AX.muted, fontSize: 11 }}>
              <div style={{ flex:1, height: 1, background:'rgba(255,255,255,.06)' }}/>
              <span style={{ letterSpacing:'.14em' }}>OR</span>
              <div style={{ flex:1, height: 1, background:'rgba(255,255,255,.06)' }}/>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
              <AXButton variant="secondary">Google</AXButton>
              <AXButton variant="secondary">Apple</AXButton>
            </div>
          </div>
        ) : (
          <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
              <AXInput label="First name" value="Jordan" onChange={()=>{}}/>
              <AXInput label="Last name" value="Reyes" onChange={()=>{}}/>
            </div>
            <AXInput label="Date of birth" value="1994 · 03 · 14" onChange={()=>{}} icon="clock"/>
            <AXInput label="Country" value="United Kingdom" onChange={()=>{}}/>
            <AXInput label="Phone" value="+44 7700 900123" onChange={()=>{}} icon="bell"/>
            <div style={{ padding: 14, borderRadius: AX.r.md, background: `rgba(${pal.glow},.06)`, border:`1px solid rgba(${pal.glow},.22)`, display:'flex', gap: 10, alignItems:'flex-start', marginTop: 4 }}>
              <Icon name="shield" size={16} color={pal.primary}/>
              <div style={{ fontSize: 11.5, color: AX.pearl, lineHeight:1.5 }}>
                Your ID is verified via Onfido. We never share your data with third parties beyond regulators.
              </div>
            </div>
            <AXButton variant="primary" size="lg" pulse fullWidth onClick={() => setFlow({ screen:'deposit', user:{ name:'Jordan', balance: 0, bonus: 0 } })} style={{ marginTop: 10 }}>
              Complete & Go to Deposit
            </AXButton>
          </div>
        )}
      </div>
    </div>
  );
};

// Deposit modal/page
const DesktopDeposit = ({ setFlow, user }) => {
  const pal = useAXPalette();
  const [method, setMethod] = React.useState('card');
  const [amount, setAmount] = React.useState(100);
  const [loading, setLoading] = React.useState(false);
  const chips = [25, 50, 100, 250, 500, 1000];
  const bonus = Math.min(amount * 3, 3000);

  return (
    <div style={{ height:'100%', background: AX.obsidian, display:'grid', gridTemplateColumns:'1fr', padding: 48, overflow:'auto', position:'relative' }}>
      <div style={{ maxWidth: 880, margin: '0 auto', width:'100%' }}>
        <button onClick={() => setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.silver, fontSize: 12, display:'flex', alignItems:'center', gap: 6, marginBottom: 24, cursor:'pointer' }}>
          <Icon name="chevL" size={14}/> Back to lobby
        </button>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom: 28 }}>
          <div>
            <h2 style={{ fontFamily: AX.display, fontSize: 56, color: AX.bone, margin:0, letterSpacing:'.01em' }}>QUICK DEPOSIT</h2>
            <p style={{ color: AX.silver, fontSize: 14, margin:'8px 0 0' }}>Instant. No fees. Secured by 256-bit SSL.</p>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize: 11, color: AX.muted, letterSpacing:'.14em', textTransform:'uppercase' }}>Current Balance</div>
            <div style={{ fontFamily: AX.mono, fontSize: 32, color: pal.primaryHi, fontWeight: 700 }}>${fmt(user?.balance || 0)}</div>
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1.2fr 1fr', gap: 24 }}>
          <Panel title="Amount" padding={24}>
            <div style={{
              border:`1px solid rgba(${pal.glow},.35)`, borderRadius: AX.r.lg,
              padding: '24px 20px', background: `linear-gradient(180deg, rgba(${pal.glow},.08), transparent)`,
              textAlign:'center',
            }}>
              <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.18em', textTransform:'uppercase', marginBottom: 6 }}>Depositing</div>
              <div style={{ display:'flex', justifyContent:'center', alignItems:'baseline', gap: 4 }}>
                <span style={{ fontFamily: AX.mono, fontSize: 20, color: pal.primaryHi, fontWeight: 600 }}>$</span>
                <input value={amount} onChange={(e) => setAmount(Number(e.target.value) || 0)} style={{
                  background:'transparent', border:'none', outline:'none', textAlign:'center', width: 240,
                  fontFamily: AX.display, fontSize: 84, color: pal.primaryHi, letterSpacing:'.01em',
                }}/>
              </div>
              <div style={{ fontSize: 11, color: AX.silver }}>+${bonus} bonus credit · {(bonus/amount*100)|0}% match</div>
            </div>
            <div style={{ display:'flex', gap: 8, marginTop: 18, flexWrap:'wrap' }}>
              {chips.map((c) => (
                <Chip key={c} active={amount === c} onClick={() => setAmount(c)}>${c}</Chip>
              ))}
            </div>
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: 11, color: AX.muted, letterSpacing:'.14em', textTransform:'uppercase', marginBottom: 10 }}>Payment method</div>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap: 8 }}>
                {[
                  {id:'card', label:'Card', icon:'card'},
                  {id:'apple', label:'Apple Pay', icon:'bolt'},
                  {id:'crypto', label:'Crypto', icon:'diamond'},
                  {id:'bank', label:'Bank', icon:'wallet'},
                ].map((m) => (
                  <button key={m.id} onClick={() => setMethod(m.id)} style={{
                    height: 72, padding: 10, borderRadius: AX.r.md,
                    background: method===m.id ? `rgba(${pal.glow},.12)` : AX.smoke,
                    border: `1px solid ${method===m.id ? `rgba(${pal.glow},.5)` : 'rgba(255,255,255,.06)'}`,
                    color: method===m.id ? pal.primaryHi : AX.pearl, cursor:'pointer',
                    display:'flex', flexDirection:'column', gap: 6, alignItems:'center', justifyContent:'center',
                    fontFamily: AX.body, fontSize: 11, fontWeight: 600,
                  }}>
                    <Icon name={m.icon} size={18} color={method===m.id ? pal.primary : AX.silver}/>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            {method === 'card' && (
              <div style={{ marginTop: 18, display:'flex', flexDirection:'column', gap: 12 }}>
                <AXInput label="Card number" value="4242 4242 4242 4242" onChange={()=>{}} icon="card"/>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12 }}>
                  <AXInput label="Expiry" value="12/28" onChange={()=>{}}/>
                  <AXInput label="CVC" value="•••" onChange={()=>{}} icon="lock"/>
                </div>
              </div>
            )}
          </Panel>

          <Panel title="Summary" padding={24}>
            <div style={{ display:'flex', flexDirection:'column', gap: 14 }}>
              <Row k="Deposit" v={`$${fmt(amount)}`}/>
              <Row k="Bonus (300%)" v={`+$${fmt(bonus)}`} accent/>
              <Row k="Free Spins" v="+ 300 spins on Aurora"/>
              <Row k="Processing fee" v="$0.00" muted/>
              <Row k="Estimated time" v="Instant"/>
              <div style={{ height: 1, background:'rgba(255,255,255,.06)', margin:'6px 0' }}/>
              <Row k="Play balance" v={`$${fmt(amount + bonus)}`} big/>
              <Row k="Withdrawable after 1× wager" v={`$${fmt(amount)}`} muted small/>
            </div>
            <AXButton variant="primary" size="xl" pulse fullWidth style={{ marginTop: 20 }}
              onClick={() => {
                setLoading(true);
                setTimeout(() => setFlow({ screen:'lobby', user: { ...user, balance: amount + bonus, bonus } }), 1400);
              }}>
              {loading ? 'Processing…' : `Deposit $${amount}`}
            </AXButton>
            <div style={{ marginTop: 14, display:'flex', gap: 10, padding: 12, background: AX.smoke, borderRadius: AX.r.md, fontSize: 11, color: AX.silver, lineHeight:1.5 }}>
              <Icon name="lock" size={14} color={AX.palettes.emerald.primary}/>
              PCI-DSS L1. Transactions encrypted end-to-end.
            </div>
          </Panel>
        </div>
      </div>

      {loading && (
        <div style={{ position:'absolute', inset: 0, background:'rgba(5,5,5,.82)', display:'grid', placeItems:'center', backdropFilter:'blur(10px)', zIndex: 20 }}>
          <div style={{ textAlign:'center' }}>
            <div style={{ width: 60, height: 60, borderRadius:'50%', background: pal.gradient, margin:'0 auto', position:'relative', boxShadow: `0 0 40px rgba(${pal.glow},.5)` }}>
              <div style={{ position:'absolute', inset: -6, borderRadius:'50%', border:`2px solid rgba(${pal.glow},.3)`, borderTopColor: pal.primary, animation:'spin 1s linear infinite' }}/>
            </div>
            <div style={{ marginTop: 20, fontFamily: AX.display, fontSize: 22, letterSpacing:'.14em', color: pal.primaryHi }}>PROCESSING · SECURED</div>
          </div>
        </div>
      )}
    </div>
  );
};

const Row = ({ k, v, accent, muted, big, small }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
    <div style={{ fontSize: small? 10 : 12, color: muted ? AX.muted : AX.silver }}>{k}</div>
    <div style={{ fontFamily: AX.mono, fontSize: big ? 24 : small ? 11 : 14, color: accent ? '#8FF0B8' : muted ? AX.muted : AX.bone, fontWeight: big ? 700 : 500 }}>{v}</div>
  </div>
);

// Game launch screen — in-game view with reels and controls
const DesktopGameLaunch = ({ setFlow, user }) => {
  const pal = useAXPalette();
  const [spinning, setSpinning] = React.useState(false);
  const [bet, setBet] = React.useState(2.0);
  const [showWin, setShowWin] = React.useState(false);

  return (
    <div style={{ height:'100%', background:'#000', display:'flex', flexDirection:'column' }}>
      {/* game top bar */}
      <div style={{ height: 48, padding:'0 20px', display:'flex', alignItems:'center', gap: 16, background:'rgba(0,0,0,.6)', borderBottom:'1px solid rgba(255,255,255,.06)' }}>
        <button onClick={() => setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.silver, cursor:'pointer', display:'flex', gap: 6, alignItems:'center', fontSize:12 }}>
          <Icon name="close" size={14}/> Exit
        </button>
        <div style={{ fontFamily: AX.display, fontSize: 14, color: pal.primaryHi, letterSpacing:'.16em' }}>AURORA</div>
        <Badge tone="gold" small>RTP 96.9%</Badge>
        <div style={{ flex:1 }}/>
        <div style={{ display:'flex', gap: 16, alignItems:'center', fontFamily: AX.mono, fontSize: 12, color: AX.pearl }}>
          <span>BAL ${fmt(user?.balance || 0)}</span>
          <span style={{ color: AX.muted }}>|</span>
          <span>WIN $0.00</span>
        </div>
        <Icon name="support" size={16} color={AX.silver}/>
        <Icon name="eye" size={16} color={AX.silver}/>
      </div>

      {/* reel area */}
      <div style={{ flex:1, position:'relative', display:'grid', placeItems:'center',
        background: `
          radial-gradient(80% 60% at 50% 0%, rgba(52,225,232,.22), transparent),
          radial-gradient(100% 80% at 50% 100%, rgba(${pal.glow},.2), transparent),
          #0A0F14`
      }}>
        {/* aurora ribbons bg */}
        <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:.4 }} viewBox="0 0 1000 500" preserveAspectRatio="none">
          <path d="M0 260 Q250 160 500 220 T1000 200 L1000 500 L0 500 z" fill="rgba(52,225,232,.15)"/>
          <path d="M0 280 Q250 380 500 300 T1000 280 L1000 500 L0 500 z" fill="rgba(141,95,255,.12)"/>
        </svg>
        {/* reels */}
        <div style={{ position:'relative', width: 780, height: 440, padding: 28, borderRadius: AX.r.xl, background:'rgba(0,0,0,.55)', border:`1px solid rgba(${pal.glow},.25)`, backdropFilter:'blur(12px)', boxShadow:'0 20px 60px rgba(0,0,0,.6)' }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap: 10, height:'100%' }}>
            {[0,1,2,3,4].map((col) => (
              <div key={col} style={{ background:'rgba(255,255,255,.04)', borderRadius: AX.r.md, display:'flex', flexDirection:'column', gap: 8, padding: 10, overflow:'hidden' }}>
                {[0,1,2].map((row) => {
                  const sym = ['◆','♦','✦','☯','◉'][((col+row*2) + (spinning? 7 : 0)) % 5];
                  const highlight = row === 1 && showWin && [0,1,2].includes(col);
                  return (
                    <div key={row} style={{
                      flex:1, display:'grid', placeItems:'center',
                      background: highlight ? pal.gradient : 'rgba(255,255,255,.04)',
                      color: highlight ? pal.textOnPrimary : pal.primaryHi,
                      borderRadius: AX.r.sm, fontSize: 44, fontFamily: AX.display,
                      boxShadow: highlight ? `0 0 30px rgba(${pal.glow},.8), inset 0 0 20px rgba(${pal.glow},.4)` : 'none',
                      transition: 'all .3s',
                      filter: spinning ? 'blur(6px)' : 'none',
                    }}>{sym}</div>
                  );
                })}
              </div>
            ))}
          </div>
          {showWin && (
            <div style={{
              position:'absolute', inset:0, display:'grid', placeItems:'center', pointerEvents:'none',
            }}>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontFamily: AX.display, fontSize: 96, color: pal.primaryHi, letterSpacing:'.02em', textShadow:`0 0 40px rgba(${pal.glow},.8)` }}>
                  BIG WIN
                </div>
                <div style={{ fontFamily: AX.mono, fontSize: 40, color: AX.bone, marginTop: 8 }}>+$247.50</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* control bar */}
      <div style={{ height: 120, padding:'16px 28px', display:'flex', alignItems:'center', gap: 20, background:'linear-gradient(0deg, #000, rgba(0,0,0,.6))', borderTop:'1px solid rgba(255,255,255,.06)' }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
          <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.18em', textTransform:'uppercase' }}>Lines</div>
          <div style={{ fontFamily: AX.mono, fontSize: 18, color: AX.bone }}>25</div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
          <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.18em', textTransform:'uppercase' }}>Bet per line</div>
          <div style={{ display:'flex', alignItems:'center', gap: 8 }}>
            <button onClick={() => setBet((b) => Math.max(0.1, +(b-0.1).toFixed(2)))} style={{ width: 28, height: 28, borderRadius:'50%', background: AX.smoke, border:'1px solid rgba(255,255,255,.08)', color: AX.pearl, cursor:'pointer' }}><Icon name="minus" size={12}/></button>
            <div style={{ fontFamily: AX.mono, fontSize: 18, color: pal.primaryHi, minWidth: 60, textAlign:'center' }}>${bet.toFixed(2)}</div>
            <button onClick={() => setBet((b) => +(b+0.1).toFixed(2))} style={{ width: 28, height: 28, borderRadius:'50%', background: AX.smoke, border:'1px solid rgba(255,255,255,.08)', color: AX.pearl, cursor:'pointer' }}><Icon name="plus" size={12}/></button>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap: 4 }}>
          <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.18em', textTransform:'uppercase' }}>Total bet</div>
          <div style={{ fontFamily: AX.mono, fontSize: 18, color: AX.bone }}>${(bet*25).toFixed(2)}</div>
        </div>

        <div style={{ flex: 1 }}/>

        <button
          onClick={() => {
            setSpinning(true);
            setTimeout(() => { setSpinning(false); setShowWin(true); setTimeout(() => setShowWin(false), 2400); }, 1100);
          }}
          style={{
            width: 130, height: 130, borderRadius:'50%',
            background: pal.gradient, color: pal.textOnPrimary,
            border:'none', cursor:'pointer',
            fontFamily: AX.display, fontSize: 22, letterSpacing:'.22em',
            boxShadow: `0 0 0 3px rgba(${pal.glow},.25), 0 0 60px rgba(${pal.glow},.6)`,
            animation: !spinning ? 'ax-pulse-gold 2.4s infinite' : 'spin 1s linear infinite',
          }}>
          {spinning ? '...' : 'SPIN'}
        </button>

        <div style={{ flex: 1 }}/>

        <AXButton variant="ghost" size="md">AUTO × 25</AXButton>
        <AXButton variant="ghost" size="md" icon="bolt">TURBO</AXButton>
        <button style={{ width: 44, height: 44, borderRadius:'50%', background: AX.smoke, border:'1px solid rgba(255,255,255,.08)', color: AX.pearl, cursor:'pointer', display:'grid', placeItems:'center' }}>
          <Icon name="clock" size={16}/>
        </button>
      </div>
    </div>
  );
};

// Jackpot overlay
const JackpotOverlay = ({ onDismiss }) => {
  const pal = useAXPalette();
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    const target = 128450.33;
    const step = target / 60;
    const i = setInterval(() => setCount((c) => {
      const next = c + step;
      if (next >= target) { clearInterval(i); return target; }
      return next;
    }), 30);
    return () => clearInterval(i);
  }, []);
  return (
    <div style={{
      position:'absolute', inset: 0, zIndex: 100, display:'grid', placeItems:'center',
      background:'radial-gradient(60% 80% at 50% 50%, rgba(232,185,75,.18), rgba(0,0,0,.88))',
      backdropFilter:'blur(8px)',
    }}>
      {/* sweep */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
        <div style={{
          position:'absolute', top:'30%', left:0, width:'40%', height:'40%',
          background: `linear-gradient(90deg, transparent, rgba(${pal.glow},.4), transparent)`,
          animation: 'ax-sweep 2.4s ease-in-out infinite',
        }}/>
      </div>
      {/* confetti */}
      {Array.from({length: 40}).map((_,i) => (
        <div key={i} style={{
          position:'absolute', width: 8 + (i%4)*3, height: 14 + (i%3)*3,
          background: i%3===0 ? pal.primary : i%3===1 ? pal.primaryHi : '#fff',
          top: '20%', left: `${5 + (i*7)%90}%`,
          '--tx': `${-200 + (i*47)%400}px`, '--tr': `${540 + (i*30)%720}deg`,
          animation: `ax-confetti ${2 + (i%4)*.4}s ${AX.ease.out} ${(i*.08)}s infinite`,
          borderRadius: 2,
        }}/>
      ))}
      {/* coin burst */}
      {Array.from({length: 14}).map((_,i) => (
        <div key={'c'+i} style={{
          position:'absolute', width: 28, height: 28, borderRadius:'50%',
          background: pal.gradient, boxShadow: `0 0 20px rgba(${pal.glow},.8)`,
          top: '60%', left: `${10 + (i*6)%80}%`,
          animation: `ax-rise ${1.6 + (i%3)*.5}s ${AX.ease.out} ${(i*.12)}s infinite`,
        }}/>
      ))}
      <div style={{ textAlign:'center', position:'relative', zIndex:2 }}>
        <div style={{ fontFamily: AX.display, fontSize: 28, color: pal.primaryHi, letterSpacing:'.3em', marginBottom: 8 }}>★ MEGA JACKPOT ★</div>
        <div className="ax-shimmer-text" style={{ fontFamily: AX.display, fontSize: 180, lineHeight:.9, letterSpacing:'.01em', '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>
          ${count.toLocaleString('en-US', { maximumFractionDigits: 2 })}
        </div>
        <div style={{ fontFamily: AX.body, fontSize: 15, color: AX.pearl, marginTop: 20, letterSpacing:'.12em', textTransform:'uppercase' }}>
          You just won the Midas Touch progressive.
        </div>
        <AXButton variant="primary" size="xl" pulse style={{ marginTop: 28 }} onClick={onDismiss}>Claim & Continue</AXButton>
      </div>
    </div>
  );
};

// Login (simpler form)
const DesktopLogin = ({ setFlow }) => {
  const pal = useAXPalette();
  return (
    <div style={{ height:'100%', background: AX.obsidian, display:'grid', placeItems:'center', padding: 48 }}>
      <div style={{ width: 440, background: AX.charcoal, padding: 36, borderRadius: AX.r.xl, border:'1px solid rgba(255,255,255,.06)', boxShadow:'0 20px 60px rgba(0,0,0,.5)' }}>
        <div style={{ textAlign:'center', marginBottom: 28 }}>
          <AXLogo size={22}/>
        </div>
        <h2 style={{ fontFamily: AX.display, fontSize: 32, color: AX.bone, margin: 0, textAlign:'center' }}>WELCOME BACK</h2>
        <div style={{ display:'flex', flexDirection:'column', gap: 14, marginTop: 24 }}>
          <AXInput label="Email" icon="mail" value="jordan@example.com" onChange={()=>{}}/>
          <AXInput label="Password" icon="lock" type="password" value="••••••••" onChange={()=>{}} right={<Icon name="eye" size={14} color={AX.silver}/>}/>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <label style={{ display:'flex', gap: 8, fontSize: 12, color: AX.silver, cursor:'pointer' }}>
              <div style={{ width:16, height:16, borderRadius:3, background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.12)' }}/>
              Remember me
            </label>
            <button style={{ background:'none', border:'none', fontSize: 12, color: pal.primaryHi, cursor:'pointer' }}>Forgot?</button>
          </div>
          <AXButton variant="primary" size="lg" pulse fullWidth onClick={() => setFlow({ screen:'lobby', user:{ name:'Jordan', balance: 412.80, bonus: 0 }})} style={{ marginTop: 6 }}>
            Log In
          </AXButton>
          <div style={{ textAlign:'center', fontSize: 12, color: AX.silver, marginTop: 8 }}>
            New here? <button onClick={() => setFlow({ screen:'register' })} style={{ background:'none', border:'none', color: pal.primaryHi, cursor:'pointer', fontWeight:600 }}>Create account</button>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { DesktopSidebar, DesktopTopBar, DesktopLobby, DesktopRegister, DesktopDeposit, DesktopGameLaunch, DesktopLogin, JackpotOverlay, JackpotTicker, HeroBanner, DESKTOP_W, DESKTOP_H });
