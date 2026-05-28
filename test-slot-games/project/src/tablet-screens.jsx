// AXclusive — Tablet (768) screens. Collapsible icon sidebar + 3-4 col game grid.
const TABLET_W = 768;
const TABLET_H = 1024;

const TabletSidebar = ({ active, setActive }) => {
  const pal = useAXPalette();
  const items = [
    { id:'lobby', icon:'home' }, { id:'slots', icon:'flame' }, { id:'live', icon:'live' },
    { id:'table', icon:'dice' }, { id:'crash', icon:'bolt' }, { id:'promos', icon:'gift' },
    { id:'tourn', icon:'trophy' }, { id:'vip', icon:'diamond' },
  ];
  return (
    <aside style={{
      width: 68, flexShrink:0, padding:'18px 0',
      background:'linear-gradient(180deg,#0B0B0B,#070707)',
      borderRight:'1px solid rgba(255,255,255,.05)',
      display:'flex', flexDirection:'column', alignItems:'center', gap: 6,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10, background: pal.gradient,
        display:'grid', placeItems:'center', fontFamily: AX.display, fontSize: 16, color: pal.textOnPrimary,
        boxShadow:`0 0 18px rgba(${pal.glow},.4)`, marginBottom: 12,
      }}>AX</div>
      {items.map((it) => {
        const isActive = active === it.id;
        return (
          <button key={it.id} onClick={() => setActive && setActive(it.id)} style={{
            width: 44, height: 44, borderRadius: 10, cursor:'pointer',
            background: isActive ? `rgba(${pal.glow},.15)` : 'transparent',
            border: isActive ? `1px solid rgba(${pal.glow},.4)` : '1px solid transparent',
            color: isActive ? pal.primaryHi : AX.silver, display:'grid', placeItems:'center',
          }}>
            <Icon name={it.icon} size={18}/>
          </button>
        );
      })}
      <div style={{ flex:1 }}/>
      <button style={{ width: 44, height: 44, borderRadius: 10, background:'transparent', border:'none', color: AX.silver, display:'grid', placeItems:'center' }}>
        <Icon name="support" size={18}/>
      </button>
    </aside>
  );
};

const TabletLobby = ({ user, setFlow }) => {
  const pal = useAXPalette();
  return (
    <div style={{ width: TABLET_W, height: TABLET_H, background: AX.obsidian, display:'flex', fontFamily: AX.body, color: AX.bone, overflow:'hidden' }}>
      <TabletSidebar active="lobby" setActive={() => {}}/>
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth: 0 }}>
        {/* top bar */}
        <header style={{ height: 56, padding:'0 20px', display:'flex', alignItems:'center', gap: 12, borderBottom:'1px solid rgba(255,255,255,.05)', background:'rgba(11,11,11,.6)', backdropFilter:'blur(12px)' }}>
          <div style={{ flex:1, maxWidth: 340, position:'relative' }}>
            <div style={{ position:'absolute', left: 12, top: 11 }}><Icon name="search" size={14} color={AX.muted}/></div>
            <input placeholder="Search 1,200+ games" style={{
              width:'100%', height: 36, padding:'0 14px 0 36px',
              background: AX.coal, border:'1px solid rgba(255,255,255,.06)',
              borderRadius: AX.r.md, color: AX.bone, fontSize: 12, outline:'none',
            }}/>
          </div>
          <div style={{ flex: 1 }}/>
          <div style={{ display:'flex', alignItems:'center', gap: 8, padding:'0 12px', height: 36, background: AX.coal, borderRadius: AX.r.md, border:'1px solid rgba(255,255,255,.06)' }}>
            <Icon name="wallet" size={12} color={pal.primary}/>
            <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.bone, fontWeight: 700 }}>${fmt(user?.balance || 0)}</div>
            <button style={{ background: pal.gradient, color: pal.textOnPrimary, height: 22, padding:'0 10px', border:'none', borderRadius: 4, fontFamily: AX.display, fontSize: 10, letterSpacing:'.14em', cursor:'pointer' }}>+ DEPOSIT</button>
          </div>
          <Avatar size={32} label="J"/>
        </header>

        <div className="ax-scroll" style={{ flex:1, overflow:'auto', padding: 20 }}>
          {/* hero */}
          <div style={{ position:'relative', height: 200, borderRadius: AX.r.xl, overflow:'hidden', marginBottom: 20,
            background:`radial-gradient(100% 100% at 100% 0%, rgba(${pal.glow},.35), transparent 55%), radial-gradient(80% 80% at 0% 100%, rgba(52,225,232,.2), transparent 60%), #0A0A0A`,
            border:'1px solid rgba(255,255,255,.06)', padding: 24, display:'flex', alignItems:'center',
          }}>
            <div style={{ flex: 1 }}>
              <Badge tone="live" small>WELCOME BONUS</Badge>
              <div style={{ fontFamily: AX.display, fontSize: 48, lineHeight:.95, marginTop: 10, letterSpacing:'.01em', color: AX.bone }}>
                300% UP TO <span className="ax-shimmer-text" style={{ '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>$3,000</span>
              </div>
              <div style={{ color: AX.silver, fontSize: 12, margin:'10px 0 14px' }}>+ 300 free spins · No wagering on first win.</div>
              <AXButton variant="primary" size="md" pulse icon="bolt">Claim Bonus</AXButton>
            </div>
            <div style={{ width: 160, height: 160, position:'relative', flexShrink: 0 }}>
              <div style={{ position:'absolute', inset: 10, borderRadius:'50%', background: pal.gradient, filter:'blur(20px)', opacity:.4 }}/>
              <svg viewBox="0 0 100 100" style={{ position:'relative', width:'100%', height:'100%' }}>
                <defs><linearGradient id="coint" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stopColor={pal.primaryHi}/><stop offset="100%" stopColor={pal.primaryLo}/></linearGradient></defs>
                <circle cx="50" cy="50" r="32" fill="url(#coint)"/>
                <text x="50" y="58" fontFamily="Anton" fontSize="26" fill={pal.textOnPrimary} textAnchor="middle">AX</text>
              </svg>
            </div>
          </div>

          {/* jackpot */}
          <div style={{ padding: '12px 16px', borderRadius: AX.r.md, marginBottom: 20,
            background:`linear-gradient(90deg, rgba(${pal.glow},.08), transparent 70%)`,
            border:`1px solid rgba(${pal.glow},.2)`,
            display:'flex', gap: 20, alignItems:'center' }}>
            <Icon name="trophy" size={16} color={pal.primary}/>
            <div style={{ fontFamily: AX.display, fontSize: 12, letterSpacing:'.16em', color: pal.primaryHi }}>JACKPOTS</div>
            <div style={{ fontFamily: AX.mono, fontSize: 14, color: pal.primaryHi, fontWeight:700 }}>$1,284,502.33</div>
            <div style={{ fontSize: 11, color: AX.silver }}>· MIDAS TOUCH</div>
          </div>

          {/* filter */}
          <div style={{ display:'flex', gap: 6, marginBottom: 18, overflowX:'auto' }} className="ax-scroll">
            {['All','Slots','Live','Table','Crash','New','Jackpot'].map((c,i) => (
              <Chip key={c} active={i===0} size="sm">{c}</Chip>
            ))}
          </div>

          {/* 3-col grid */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontFamily: AX.display, fontSize: 14, letterSpacing:'.14em', marginBottom: 12, color: AX.bone }}>TRENDING</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 10 }}>
              {GAME_CATALOG.slice(0, 6).map((g, i) => (
                <div key={g.id} className="ax-enter" style={{ animationDelay: `${i*40}ms`, width:'100%' }}>
                  <div style={{ transform:'scale(1.45)', transformOrigin:'top left', width:'100%' }}/>
                  <GameCover game={g} size="md"/>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontFamily: AX.display, fontSize: 14, letterSpacing:'.14em', marginBottom: 12, color: AX.bone }}>JACKPOT GAMES</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 10 }}>
              {GAME_CATALOG.slice(6,10).map((g,i)=>(<GameCover key={g.id} game={g} size="sm"/>))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { TabletSidebar, TabletLobby, TABLET_W, TABLET_H });
