// AXclusive — Mobile (375×812) screens with sticky bottom nav + bottom sheets.

const MOBILE_W = 375;
const MOBILE_H = 812;

const MobileFrame = ({ children, showStatus = true, bg = AX.obsidian }) => (
  <div style={{
    width: MOBILE_W, height: MOBILE_H, position:'relative',
    background: bg, overflow:'hidden', fontFamily: AX.body, color: AX.bone,
  }}>
    {showStatus && (
      <div style={{
        height: 44, padding:'0 20px', display:'flex', alignItems:'center', justifyContent:'space-between',
        fontSize: 13, fontWeight: 700, color: AX.bone,
        position:'relative', zIndex: 10,
      }}>
        <span style={{ fontFamily: AX.mono }}>9:41</span>
        <div style={{ display:'flex', gap: 6, alignItems:'center' }}>
          <div style={{ width: 16, height: 9, border:'1px solid rgba(255,255,255,.6)', borderRadius: 2, position:'relative' }}>
            <div style={{ position:'absolute', inset: 1, right: 4, background: AX.bone, borderRadius: 1 }}/>
          </div>
        </div>
      </div>
    )}
    {children}
  </div>
);

const MobileBottomNav = ({ active, setActive, onDeposit }) => {
  const pal = useAXPalette();
  const items = [
    { id:'home', label:'Home', icon:'home' },
    { id:'promos', label:'Promos', icon:'gift' },
    { id:'deposit', label:'Deposit', icon:'wallet', primary: true },
    { id:'live', label:'Live', icon:'live' },
    { id:'profile', label:'Profile', icon:'user' },
  ];
  return (
    <div style={{
      position:'absolute', left: 0, right: 0, bottom: 0,
      padding:'10px 12px 22px',
      background:'rgba(5,5,5,.85)', backdropFilter:'blur(24px)',
      borderTop:'1px solid rgba(255,255,255,.06)',
      display:'flex', justifyContent:'space-around', alignItems:'flex-end', gap: 4,
    }}>
      {items.map((it) => {
        const isActive = active === it.id;
        if (it.primary) {
          return (
            <button key={it.id} onClick={() => onDeposit && onDeposit()} style={{
              width: 56, height: 56, borderRadius:'50%',
              background: pal.gradient, color: pal.textOnPrimary, border:'none', cursor:'pointer',
              display:'grid', placeItems:'center',
              boxShadow: `0 0 0 4px ${AX.obsidian}, 0 0 24px rgba(${pal.glow},.55)`,
              marginBottom: 10,
            }}>
              <Icon name={it.icon} size={22} color={pal.textOnPrimary}/>
            </button>
          );
        }
        return (
          <button key={it.id} onClick={() => setActive && setActive(it.id)} style={{
            flex: 1, background:'none', border:'none', cursor:'pointer',
            display:'flex', flexDirection:'column', alignItems:'center', gap: 4, padding: '6px 0',
            color: isActive ? pal.primaryHi : AX.muted,
          }}>
            <Icon name={it.icon} size={20}/>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing:'.06em' }}>{it.label}</span>
            {isActive && <div style={{ width: 16, height: 2, borderRadius: 2, background: pal.primary }}/>}
          </button>
        );
      })}
    </div>
  );
};

const MobileHeader = ({ user, onMenu }) => {
  const pal = useAXPalette();
  return (
    <div style={{ padding:'4px 16px 12px', display:'flex', alignItems:'center', gap: 10 }}>
      <button onClick={onMenu} style={{ background:'none', border:'none', color: AX.bone, cursor:'pointer', padding: 4 }}>
        <Icon name="menu" size={22}/>
      </button>
      <AXLogo size={14}/>
      <div style={{ flex: 1 }}/>
      {user ? (
        <div style={{ display:'flex', alignItems:'center', gap: 8, padding:'5px 12px', background: AX.coal, borderRadius: 999, border:'1px solid rgba(255,255,255,.06)' }}>
          <Icon name="wallet" size={12} color={pal.primary}/>
          <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.bone, fontWeight: 700 }}>${fmt(user.balance)}</div>
        </div>
      ) : (
        <button style={{ background: pal.gradient, color: pal.textOnPrimary, border:'none', height: 32, padding:'0 14px', borderRadius: 999, fontFamily: AX.display, fontSize: 11, letterSpacing:'.14em', cursor:'pointer', boxShadow:`0 0 14px rgba(${pal.glow},.35)` }}>
          JOIN
        </button>
      )}
    </div>
  );
};

// Mobile Lobby
const MobileLobby = ({ user, setFlow }) => {
  const pal = useAXPalette();
  const [cat, setCat] = React.useState('all');
  const cats = ['All','Slots','Live','Table','Crash','New','Jackpot'];
  return (
    <MobileFrame>
      <MobileHeader user={user} />
      {/* search */}
      <div style={{ padding:'0 16px 14px' }}>
        <div style={{ display:'flex', alignItems:'center', gap: 8, height: 40, padding:'0 14px', background: AX.coal, borderRadius: AX.r.md, border:'1px solid rgba(255,255,255,.06)' }}>
          <Icon name="search" size={14} color={AX.silver}/>
          <input placeholder="Search games…" style={{ flex:1, background:'transparent', border:'none', outline:'none', color: AX.bone, fontSize: 13 }}/>
          <Icon name="filter" size={14} color={AX.silver}/>
        </div>
      </div>

      <div style={{ height: MOBILE_H - 44 - 56 - 88, overflow:'auto' }} className="ax-scroll">
        {/* hero */}
        <div style={{ margin: '0 16px 20px', height: 180, borderRadius: AX.r.lg, overflow:'hidden', position:'relative',
          background:`radial-gradient(100% 100% at 100% 0%, rgba(${pal.glow},.35), transparent 55%), #0A0A0A`,
          border:'1px solid rgba(255,255,255,.06)',
        }}>
          <div style={{ padding: 18 }}>
            <Badge tone="live" small>WELCOME BONUS</Badge>
            <div style={{ fontFamily: AX.display, fontSize: 36, lineHeight:.95, marginTop: 10, letterSpacing:'.01em', color: AX.bone }}>
              300% UP TO<br/>
              <span className="ax-shimmer-text" style={{ '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>$3,000</span>
            </div>
            <div style={{ marginTop: 14 }}>
              <button style={{ background: pal.gradient, color: pal.textOnPrimary, border:'none', height: 34, padding:'0 16px', borderRadius: 999, fontFamily: AX.display, fontSize: 12, letterSpacing:'.16em', cursor:'pointer', boxShadow:`0 0 20px rgba(${pal.glow},.5)` }}>CLAIM NOW</button>
            </div>
          </div>
          <div style={{ position:'absolute', right: -20, bottom: -20, width: 140, height: 140, borderRadius:'50%', background: pal.gradient, filter:'blur(20px)', opacity:.35 }}/>
        </div>

        {/* jackpot strip */}
        <div style={{ margin:'0 16px 20px', padding: 14, borderRadius: AX.r.md, background:`linear-gradient(90deg, rgba(${pal.glow},.1), transparent)`, border:`1px solid rgba(${pal.glow},.2)` }}>
          <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 8 }}>
            <Icon name="trophy" size={12} color={pal.primary}/>
            <div style={{ fontFamily: AX.display, fontSize: 11, letterSpacing:'.18em', color: pal.primaryHi }}>MEGA JACKPOT</div>
          </div>
          <div style={{ fontFamily: AX.mono, fontSize: 22, color: pal.primaryHi, fontWeight: 700 }}>$1,284,502.33</div>
        </div>

        {/* cat chips */}
        <div style={{ display:'flex', gap: 6, padding:'0 16px 16px', overflowX:'auto' }} className="ax-scroll">
          {cats.map((c) => <Chip key={c} active={cat===c.toLowerCase()} onClick={() => setCat(c.toLowerCase())} size="sm">{c}</Chip>)}
        </div>

        {/* trending — 2-col grid */}
        <div style={{ padding:'0 16px 20px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
            <div style={{ fontFamily: AX.display, fontSize: 16, letterSpacing:'.1em', color: AX.bone }}>TRENDING</div>
            <div style={{ fontSize: 11, color: pal.primaryHi, letterSpacing:'.1em' }}>SEE ALL →</div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
            {GAME_CATALOG.slice(0, 6).map((g, i) => (
              <div key={g.id} onClick={() => setFlow && setFlow({ screen:'game', game: g })} className="ax-enter" style={{ animationDelay: `${i*40}ms` }}>
                <GameCover game={g} size="md"/>
              </div>
            ))}
          </div>
        </div>

        {/* horizontal live */}
        <div style={{ padding:'0 0 20px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12, padding:'0 16px' }}>
            <div style={{ fontFamily: AX.display, fontSize: 16, letterSpacing:'.1em', color: AX.bone, display:'flex', gap: 8, alignItems:'center' }}>
              LIVE <Badge tone="live" small>ONLINE</Badge>
            </div>
            <div style={{ fontSize: 11, color: pal.primaryHi, letterSpacing:'.1em' }}>SEE ALL →</div>
          </div>
          <div style={{ display:'flex', gap: 10, padding:'0 16px', overflowX:'auto' }} className="ax-scroll">
            {LIVE_CATALOG.map((g) => {
              const gg = { ...g, hues:[g.motif==='card'? 140 : g.motif==='dice'? 340 : g.motif==='diam'? 280 : 190, 200], rtp:'LIVE', volatility:'—' };
              return <GameCover key={g.id} game={gg} size="wide"/>;
            })}
          </div>
        </div>
      </div>

      <MobileBottomNav active="home" setActive={() => {}} onDeposit={() => setFlow && setFlow({ screen:'deposit' })}/>
    </MobileFrame>
  );
};

// Mobile Register
const MobileRegister = ({ setFlow }) => {
  const pal = useAXPalette();
  return (
    <MobileFrame>
      <div style={{ padding:'4px 16px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <button onClick={() => setFlow && setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.silver, cursor:'pointer' }}><Icon name="close" size={20}/></button>
        <div style={{ fontSize: 11, color: AX.muted, letterSpacing:'.14em' }}>STEP 1/2</div>
      </div>
      <div style={{ padding: '16px 20px 0' }}>
        <AXLogo size={16}/>
        <h2 style={{ fontFamily: AX.display, fontSize: 40, lineHeight:1, margin:'20px 0 8px', letterSpacing:'.01em', color: AX.bone }}>
          JOIN THE<br/>INNER CIRCLE
        </h2>
        <p style={{ color: AX.silver, fontSize: 13, margin:'0 0 24px' }}>Takes 40 seconds.</p>

        <div style={{ display:'flex', flexDirection:'column', gap: 12 }}>
          <AXInput label="Email" icon="mail" value="jordan@example.com" onChange={()=>{}}/>
          <AXInput label="Password" icon="lock" type="password" value="••••••••" onChange={()=>{}} hint="8+ chars · 1 number · 1 symbol"/>
          <AXInput label="Promo code" icon="promo" value="AX300" onChange={()=>{}} right={<Badge tone="gold" small>+300</Badge>}/>

          <label style={{ display:'flex', gap: 10, fontSize: 11.5, color: AX.pearl, lineHeight:1.5, marginTop: 6 }}>
            <div style={{ width:18, height:18, borderRadius:4, background:`rgba(${pal.glow},.15)`, border:`1px solid rgba(${pal.glow},.5)`, display:'grid', placeItems:'center', flexShrink:0 }}>
              <Icon name="check" size={12} color={pal.primaryHi}/>
            </div>
            I'm 18+ and accept the Terms & Privacy.
          </label>
          <AXButton variant="primary" size="lg" pulse fullWidth onClick={() => setFlow && setFlow({ screen:'deposit' })} style={{ marginTop: 10 }}>
            Create Account
          </AXButton>
          <div style={{ display:'flex', alignItems:'center', gap: 10, margin: '4px 0', color: AX.muted, fontSize: 11 }}>
            <div style={{ flex:1, height:1, background:'rgba(255,255,255,.06)' }}/>OR<div style={{ flex:1, height:1, background:'rgba(255,255,255,.06)' }}/>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
            <AXButton variant="secondary">Google</AXButton>
            <AXButton variant="secondary">Apple</AXButton>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
};

// Mobile Deposit bottom sheet
const MobileDeposit = ({ setFlow, user }) => {
  const pal = useAXPalette();
  const [amount, setAmount] = React.useState(100);
  const chips = [25, 50, 100, 250, 500];
  const bonus = Math.min(amount * 3, 3000);
  return (
    <MobileFrame bg="rgba(0,0,0,.6)">
      {/* dimmed lobby behind */}
      <div style={{ position:'absolute', inset:0, background:'rgba(5,5,5,.75)', backdropFilter:'blur(8px)', zIndex:1 }}/>
      {/* sheet */}
      <div style={{
        position:'absolute', left:0, right:0, bottom:0, zIndex: 2,
        background: AX.charcoal, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: '12px 20px 32px', maxHeight: 720,
        boxShadow:'0 -20px 60px rgba(0,0,0,.6)',
        border:'1px solid rgba(255,255,255,.08)',
        borderBottom:'none',
      }}>
        <div style={{ width: 44, height: 4, borderRadius: 2, background:'rgba(255,255,255,.15)', margin:'0 auto 16px' }}/>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 20 }}>
          <div style={{ fontFamily: AX.display, fontSize: 24, letterSpacing:'.02em' }}>QUICK DEPOSIT</div>
          <button onClick={() => setFlow && setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.silver }}><Icon name="close" size={20}/></button>
        </div>

        <div style={{
          border:`1px solid rgba(${pal.glow},.35)`, borderRadius: AX.r.lg,
          padding: '20px 16px', background: `linear-gradient(180deg, rgba(${pal.glow},.08), transparent)`,
          textAlign:'center', marginBottom: 18,
        }}>
          <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.2em', textTransform:'uppercase', marginBottom: 4 }}>Depositing</div>
          <div style={{ display:'flex', alignItems:'baseline', justifyContent:'center' }}>
            <span style={{ fontFamily: AX.mono, fontSize: 18, color: pal.primaryHi }}>$</span>
            <input value={amount} onChange={(e) => setAmount(Number(e.target.value) || 0)} style={{
              background:'transparent', border:'none', outline:'none', textAlign:'center', width: 200,
              fontFamily: AX.display, fontSize: 64, color: pal.primaryHi,
            }}/>
          </div>
          <div style={{ fontSize: 11, color: AX.silver }}>+${bonus} bonus</div>
        </div>

        <div style={{ display:'flex', gap: 6, marginBottom: 18, flexWrap:'wrap' }}>
          {chips.map((c) => <Chip key={c} active={amount===c} onClick={() => setAmount(c)} size="sm">${c}</Chip>)}
        </div>

        <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase', marginBottom: 8 }}>Method</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 8, marginBottom: 18 }}>
          {[{id:'card',label:'Card',icon:'card'},{id:'apple',label:'Apple Pay',icon:'bolt'},{id:'crypto',label:'Crypto',icon:'diamond'}].map((m, i) => (
            <button key={m.id} style={{
              height: 56, borderRadius: AX.r.md,
              background: i===0 ? `rgba(${pal.glow},.12)` : AX.smoke,
              border:`1px solid ${i===0 ? `rgba(${pal.glow},.5)` : 'rgba(255,255,255,.06)'}`,
              color: i===0 ? pal.primaryHi : AX.pearl,
              display:'flex', flexDirection:'column', gap: 4, alignItems:'center', justifyContent:'center',
              fontSize: 10, fontWeight: 700, letterSpacing:'.06em',
            }}>
              <Icon name={m.icon} size={16}/>{m.label}
            </button>
          ))}
        </div>

        <div style={{ padding: 12, background: AX.coal, borderRadius: AX.r.md, display:'flex', justifyContent:'space-between', fontSize: 12, marginBottom: 14 }}>
          <span style={{ color: AX.silver }}>Play balance</span>
          <span style={{ fontFamily: AX.mono, color: pal.primaryHi, fontWeight: 700 }}>${fmt(amount + bonus)}</span>
        </div>

        <AXButton variant="primary" size="lg" pulse fullWidth onClick={() => setFlow && setFlow({ screen:'lobby', user: { balance: amount + bonus, bonus }})}>
          Deposit ${amount} →
        </AXButton>
        <div style={{ marginTop: 12, display:'flex', gap: 6, fontSize: 10, color: AX.muted, justifyContent:'center' }}>
          <Icon name="lock" size={11} color={AX.palettes.emerald.primary}/> Encrypted · Instant
        </div>
      </div>
    </MobileFrame>
  );
};

// Mobile game launch (landscape rotate prompt variation — we keep portrait slim version)
const MobileGame = ({ setFlow, user }) => {
  const pal = useAXPalette();
  const [spinning, setSpinning] = React.useState(false);
  return (
    <MobileFrame bg="#000">
      <div style={{ position:'absolute', inset:0, background:`radial-gradient(80% 50% at 50% 20%, rgba(52,225,232,.2), transparent), #0A0F14` }}/>
      <div style={{ position:'relative', padding:'4px 14px 10px', display:'flex', alignItems:'center', gap: 10, zIndex: 2 }}>
        <button onClick={() => setFlow && setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.bone }}><Icon name="close" size={18}/></button>
        <div style={{ fontFamily: AX.display, fontSize: 13, color: pal.primaryHi, letterSpacing:'.16em' }}>AURORA</div>
        <div style={{ flex:1 }}/>
        <div style={{ fontFamily: AX.mono, fontSize: 11, color: AX.bone }}>${fmt(user?.balance || 0)}</div>
      </div>

      {/* reels — smaller 3x3 */}
      <div style={{ position:'absolute', top: 110, left: 20, right: 20, bottom: 220,
        padding: 12, borderRadius: AX.r.lg, background:'rgba(0,0,0,.6)', border:`1px solid rgba(${pal.glow},.3)`, backdropFilter:'blur(10px)' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 6, height:'100%' }}>
          {[0,1,2].map((col) => (
            <div key={col} style={{ display:'flex', flexDirection:'column', gap: 4, background:'rgba(255,255,255,.03)', borderRadius: AX.r.sm, padding: 6 }}>
              {[0,1,2].map((row) => {
                const sym = ['◆','♦','✦','☯','◉'][((col+row*2)) % 5];
                const hit = row === 1;
                return (
                  <div key={row} style={{
                    flex:1, display:'grid', placeItems:'center',
                    background: hit ? pal.gradient : 'rgba(255,255,255,.04)',
                    color: hit ? pal.textOnPrimary : pal.primaryHi,
                    borderRadius: AX.r.xs, fontSize: 30, fontFamily: AX.display,
                    boxShadow: hit ? `0 0 20px rgba(${pal.glow},.7)` : 'none',
                    filter: spinning ? 'blur(4px)' : 'none',
                  }}>{sym}</div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* controls */}
      <div style={{ position:'absolute', bottom: 0, left: 0, right: 0, padding:'16px 20px 28px', background:'linear-gradient(0deg, #000, transparent)', zIndex: 2 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.16em' }}>BET</div>
            <div style={{ fontFamily: AX.mono, fontSize: 16, color: pal.primaryHi }}>$2.00</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.16em' }}>WIN</div>
            <div style={{ fontFamily: AX.mono, fontSize: 16, color: AX.bone }}>$0.00</div>
          </div>
        </div>
        <div style={{ display:'flex', gap: 12, alignItems:'center', justifyContent:'center' }}>
          <button style={{ width: 44, height: 44, borderRadius:'50%', background: AX.smoke, border:'1px solid rgba(255,255,255,.08)', color: AX.pearl }}><Icon name="minus" size={14}/></button>
          <button
            onClick={() => { setSpinning(true); setTimeout(()=>setSpinning(false), 900); }}
            style={{
              width: 92, height: 92, borderRadius:'50%',
              background: pal.gradient, color: pal.textOnPrimary, border:'none',
              fontFamily: AX.display, fontSize: 18, letterSpacing:'.22em',
              boxShadow: `0 0 0 3px rgba(${pal.glow},.25), 0 0 40px rgba(${pal.glow},.6)`,
              animation: !spinning ? 'ax-pulse-gold 2.4s infinite' : 'spin 1s linear infinite',
            }}>
            {spinning ? '...' : 'SPIN'}
          </button>
          <button style={{ width: 44, height: 44, borderRadius:'50%', background: AX.smoke, border:'1px solid rgba(255,255,255,.08)', color: AX.pearl }}><Icon name="plus" size={14}/></button>
        </div>
      </div>
    </MobileFrame>
  );
};

// Hamburger menu
const MobileMenu = ({ setFlow }) => {
  const pal = useAXPalette();
  const items = [
    { label:'Lobby', icon:'home' }, { label:'Slots', icon:'flame' }, { label:'Live Casino', icon:'live' },
    { label:'Table', icon:'dice' }, { label:'Tournaments', icon:'trophy' }, { label:'VIP Club', icon:'diamond' },
    { label:'Promotions', icon:'gift' }, { label:'History', icon:'clock' }, { label:'Support', icon:'support' },
  ];
  return (
    <MobileFrame>
      <div style={{ padding:'4px 16px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <AXLogo size={14}/>
        <button onClick={() => setFlow && setFlow({ screen:'lobby' })} style={{ background:'none', border:'none', color: AX.bone }}><Icon name="close" size={22}/></button>
      </div>
      <div style={{ padding: '20px 16px' }}>
        <div style={{ display:'flex', alignItems:'center', gap: 12, padding: 14, borderRadius: AX.r.md, background: AX.coal, border:'1px solid rgba(255,255,255,.06)', marginBottom: 18 }}>
          <Avatar size={44} label="J"/>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: AX.display, fontSize: 16, color: AX.bone }}>JORDAN</div>
            <div style={{ fontSize: 11, color: pal.primaryHi, letterSpacing:'.1em', marginTop: 2 }}>VIP · TIER 3 · PEARL</div>
          </div>
          <Icon name="chevR" size={16} color={AX.silver}/>
        </div>
        <div style={{ padding: 12, borderRadius: AX.r.md, background:`linear-gradient(135deg, rgba(${pal.glow},.15), transparent)`, border:`1px solid rgba(${pal.glow},.3)`, marginBottom: 20 }}>
          <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase' }}>Play balance</div>
          <div style={{ fontFamily: AX.mono, fontSize: 22, color: pal.primaryHi, fontWeight: 700, marginTop: 4 }}>$412.80</div>
          <div style={{ display:'flex', gap: 8, marginTop: 10 }}>
            <AXButton variant="primary" size="sm" icon="plus" style={{ flex:1 }}>Deposit</AXButton>
            <AXButton variant="secondary" size="sm" style={{ flex:1 }}>Withdraw</AXButton>
          </div>
        </div>
        {items.map((it) => (
          <button key={it.label} style={{
            display:'flex', alignItems:'center', gap: 14, width:'100%', padding:'14px 6px',
            background:'none', border:'none', borderBottom:'1px solid rgba(255,255,255,.04)',
            color: AX.pearl, fontFamily: AX.body, fontSize: 14, textAlign:'left', cursor:'pointer',
          }}>
            <Icon name={it.icon} size={18} color={AX.silver}/>
            {it.label}
            <div style={{ flex:1 }}/>
            <Icon name="chevR" size={14} color={AX.muted}/>
          </button>
        ))}
      </div>
    </MobileFrame>
  );
};

Object.assign(window, { MobileFrame, MobileHeader, MobileBottomNav, MobileLobby, MobileRegister, MobileDeposit, MobileGame, MobileMenu, MOBILE_W, MOBILE_H });
