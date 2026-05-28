// AXclusive — Sub-pages: Slots, Live Casino, Tournaments

// ── Shared: page header ────────────────────────────────────
const PageHeader = ({ eyebrow, title, subtitle, right }) => {
  const pal = useAXPalette();
  return (
    <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom: 24 }}>
      <div>
        {eyebrow && <div style={{ fontSize: 11, color: pal.primaryHi, letterSpacing:'.2em', textTransform:'uppercase', fontWeight:700, marginBottom: 8 }}>{eyebrow}</div>}
        <h1 style={{ fontFamily: AX.display, fontSize: 64, letterSpacing:'.01em', color: AX.bone, margin: 0, lineHeight:.95 }}>{title}</h1>
        {subtitle && <p style={{ color: AX.silver, fontSize: 14, margin:'10px 0 0', maxWidth: 560 }}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
};

// ── SLOTS SUB-PAGE ─────────────────────────────────────────
const DesktopSlots = ({ setFlow }) => {
  const pal = useAXPalette();
  const [cat, setCat] = React.useState('all');
  const [sort, setSort] = React.useState('popular');
  const [provider, setProvider] = React.useState('all');
  const providers = ['all', 'NOVA', 'OBSIDIAN', 'LUMEN', 'VELV', 'PRIMA', 'AXCL'];
  const cats = ['all','new','jackpot','megaways','fruits','mythic','hi-volatility'];

  return (
    <div style={{ padding: '28px 32px', overflow:'auto', height:'100%', background: AX.obsidian }}>
      <PageHeader
        eyebrow="Catalog · 1,240 titles"
        title="SLOTS"
        subtitle="Every reel, every provider, every RTP. Filter by volatility, provider, or jackpot tier."
        right={
          <div style={{ display:'flex', gap: 10 }}>
            <AXButton variant="secondary" size="md" icon="filter">Advanced filters</AXButton>
            <AXButton variant="primary" size="md" icon="trophy" pulse>Jackpots</AXButton>
          </div>
        }
      />

      {/* stats strip */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
        {[
          { n:'1,240', l:'Total slots', i:'flame' },
          { n:'47', l:'Released this month', i:'star' },
          { n:'96.8%', l:'Avg. RTP', i:'trend' },
          { n:'$1.2M', l:'Top jackpot', i:'trophy' },
        ].map((s) => (
          <div key={s.l} style={{ padding: 16, borderRadius: AX.r.md, background: AX.charcoal, border:'1px solid rgba(255,255,255,.06)', display:'flex', alignItems:'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: AX.r.sm, background: `rgba(${pal.glow},.12)`, display:'grid', placeItems:'center' }}>
              <Icon name={s.i} size={16} color={pal.primaryHi}/>
            </div>
            <div>
              <div style={{ fontFamily: AX.display, fontSize: 22, color: pal.primaryHi, letterSpacing:'.02em' }}>{s.n}</div>
              <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase' }}>{s.l}</div>
            </div>
          </div>
        ))}
      </div>

      {/* category chips */}
      <div style={{ display:'flex', gap: 6, marginBottom: 16, flexWrap:'wrap' }}>
        {cats.map((c) => <Chip key={c} active={cat===c} onClick={() => setCat(c)}>{c}</Chip>)}
      </div>

      {/* sort + provider row */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 20 }}>
        <div style={{ display:'flex', gap: 6 }}>
          {providers.map((p) => <Chip key={p} size="sm" active={provider===p} onClick={() => setProvider(p)}>{p}</Chip>)}
        </div>
        <Segmented
          size="sm"
          options={[{label:'Popular',value:'popular'},{label:'New',value:'new'},{label:'RTP ↓',value:'rtp'},{label:'A–Z',value:'az'}]}
          value={sort} onChange={setSort}
        />
      </div>

      {/* 6-col game grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap: 14, marginBottom: 24 }}>
        {[...GAME_CATALOG, ...GAME_CATALOG].slice(0, 24).map((g, i) => (
          <div key={`${g.id}-${i}`} className="ax-enter" style={{ animationDelay: `${i*30}ms` }}>
            <GameTile game={g} size="md"/>
            <div style={{ marginTop: 8, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
              <div style={{ fontFamily: AX.body, fontSize: 10, color: AX.muted, letterSpacing:'.12em' }}>{g.tag.toUpperCase()}</div>
              <div style={{ fontFamily: AX.mono, fontSize: 10, color: pal.primaryHi }}>{g.rtp}</div>
            </div>
          </div>
        ))}
      </div>

      {/* load more */}
      <div style={{ textAlign:'center', padding: '12px 0 32px' }}>
        <AXButton variant="ghost" size="md" icon="chevD">Load 24 more</AXButton>
        <div style={{ fontSize: 11, color: AX.muted, marginTop: 10 }}>Showing 24 of 1,240 · ordered by {sort}</div>
      </div>
    </div>
  );
};

// ── LIVE CASINO SUB-PAGE ───────────────────────────────────
const DesktopLive = ({ setFlow }) => {
  const pal = useAXPalette();
  const [room, setRoom] = React.useState('all');
  const rooms = ['all','blackjack','roulette','baccarat','poker','game-shows','crash'];

  // Extended live catalog for page view
  const liveRooms = [
    { id:'bj1', title:'BLACKJACK · VIP',    dealer:'Maya',    seats:'3/7',  min:50,   max:5000,  motif:'card',  hues:[140,200], badges:['live','hot'] },
    { id:'bj2', title:'BLACKJACK · SPEED',  dealer:'Oren',    seats:'5/7',  min:10,   max:2500,  motif:'card',  hues:[200,240], badges:['live'] },
    { id:'rl1', title:'ROULETTE · LUX',     dealer:'Isabel',  seats:'12',   min:1,    max:10000, motif:'dice',  hues:[340,10],  badges:['live'] },
    { id:'rl2', title:'IMMERSIVE ROULETTE', dealer:'—',       seats:'24',   min:.50,  max:5000,  motif:'dice',  hues:[280,320], badges:['live','hot'] },
    { id:'bc1', title:'BACCARAT · SQUEEZE', dealer:'Yuki',    seats:'6/8',  min:25,   max:2500,  motif:'diam',  hues:[280,320], badges:['live'] },
    { id:'bc2', title:'BACCARAT · SPEED',   dealer:'Kai',     seats:'unlim',min:5,    max:1500,  motif:'diam',  hues:[220,260], badges:['live'] },
    { id:'pk1', title:'CASINO HOLD\'EM',    dealer:'Ren',     seats:'4/7',  min:5,    max:1000,  motif:'card',  hues:[40,20],   badges:['live'] },
    { id:'sh1', title:'CRASH · PRIME',      dealer:'auto',    seats:'184',  min:.10,  max:1000,  motif:'bolt',  hues:[190,290], badges:['live','hot'] },
  ];

  return (
    <div style={{ padding: '28px 32px', overflow:'auto', height:'100%', background: AX.obsidian }}>
      <PageHeader
        eyebrow={<span style={{ display:'inline-flex', alignItems:'center', gap: 6 }}><span style={{ width:6,height:6,borderRadius:999,background:'#FF5566',boxShadow:'0 0 6px #FF5566' }}/> 18 rooms streaming · 2,147 players</span>}
        title="LIVE CASINO"
        subtitle="Real dealers, real tables, real chips. 4K streams. HD audio."
        right={<AXButton variant="secondary" size="md" icon="support">Tip a dealer</AXButton>}
      />

      {/* featured lobby rail — big wide cards */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap: 14, marginBottom: 28 }}>
        {/* featured large */}
        <div style={{ position:'relative', height: 320, borderRadius: AX.r.xl, overflow:'hidden',
          background:'radial-gradient(120% 90% at 30% 20%, rgba(61,214,140,.2), transparent 55%), linear-gradient(180deg,#052013,#020807)',
          border:`1px solid rgba(${pal.glow},.2)`,
        }}>
          {/* felt table */}
          <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:.55 }}>
            <ellipse cx="200" cy="160" rx="180" ry="60" fill="rgba(61,214,140,.15)" stroke="rgba(255,255,255,.12)" strokeWidth=".5"/>
            <ellipse cx="200" cy="160" rx="150" ry="45" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth=".5"/>
            {[0,1,2,3,4].map(i => <circle key={i} cx={80 + i*60} cy={175} r="8" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.15)" strokeWidth=".5"/>)}
          </svg>
          <div style={{ position:'absolute', inset:0, padding: 28, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
            <div style={{ display:'flex', gap: 6 }}>
              <Badge tone="live" small>LIVE · 4K</Badge>
              <Badge tone="hot" small>FEATURED</Badge>
            </div>
            <div>
              <div style={{ fontFamily: AX.display, fontSize: 52, lineHeight:.95, color: AX.bone, letterSpacing:'.01em' }}>
                VIP BLACKJACK<br/>
                <span style={{ color: pal.primaryHi, fontSize: 28 }}>DEALER MAYA · ROOM 07</span>
              </div>
              <div style={{ display:'flex', gap: 20, marginTop: 14, fontSize: 12, color: AX.silver }}>
                <div><span style={{ color: AX.muted }}>Seats </span><span style={{ color: AX.bone, fontFamily: AX.mono }}>3/7</span></div>
                <div><span style={{ color: AX.muted }}>Min </span><span style={{ color: pal.primaryHi, fontFamily: AX.mono }}>$50</span></div>
                <div><span style={{ color: AX.muted }}>Max </span><span style={{ color: pal.primaryHi, fontFamily: AX.mono }}>$5,000</span></div>
                <div><span style={{ color: AX.muted }}>Avg hand </span><span style={{ color: AX.bone, fontFamily: AX.mono }}>24s</span></div>
              </div>
              <div style={{ marginTop: 18, display:'flex', gap: 10 }}>
                <AXButton variant="primary" size="lg" pulse icon="play">Take a seat</AXButton>
                <AXButton variant="ghost" size="lg" icon="eye">Watch</AXButton>
              </div>
            </div>
          </div>
          {/* live pip */}
          <div style={{ position:'absolute', top: 20, right: 20, padding:'4px 10px', borderRadius: 999, background:'rgba(0,0,0,.5)', backdropFilter:'blur(8px)', display:'flex', gap: 6, alignItems:'center' }}>
            <div style={{ width: 6, height: 6, borderRadius:999, background:'#FF5566', boxShadow:'0 0 6px #FF5566' }}/>
            <div style={{ fontSize: 10, color: AX.bone, letterSpacing:'.14em', fontWeight:700 }}>184 WATCHING</div>
          </div>
        </div>

        {/* side features */}
        {[
          { title:'ROULETTE · LUX', hues:[340,10], dealer:'Isabel', players:247, motif:'dice' },
          { title:'BACCARAT · SQUEEZE', hues:[280,320], dealer:'Yuki', players:96, motif:'diam' },
        ].map((f) => (
          <div key={f.title} style={{ position:'relative', height: 320, borderRadius: AX.r.xl, overflow:'hidden',
            background:`radial-gradient(100% 90% at 50% 0%, oklch(0.35 0.15 ${f.hues[0]}), #050505 60%)`,
            border:'1px solid rgba(255,255,255,.08)',
          }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:.35 }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth=".5"/>
              <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,.2)" strokeWidth=".4"/>
            </svg>
            <div style={{ position:'absolute', inset:0, padding: 18, display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
              <Badge tone="live" small>LIVE</Badge>
              <div>
                <div style={{ fontFamily: AX.display, fontSize: 24, color: AX.bone, letterSpacing:'.02em', lineHeight: 1 }}>{f.title}</div>
                <div style={{ fontSize: 11, color: AX.silver, marginTop: 6 }}>Dealer {f.dealer}</div>
                <div style={{ fontSize: 10, color: AX.muted, marginTop: 4, letterSpacing:'.12em' }}>{f.players} PLAYERS</div>
                <AXButton variant="primary" size="sm" style={{ marginTop: 12 }}>Join table</AXButton>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* room filter */}
      <div style={{ display:'flex', gap: 6, marginBottom: 18, flexWrap:'wrap' }}>
        {rooms.map((r) => <Chip key={r} active={room===r} onClick={() => setRoom(r)}>{r}</Chip>)}
      </div>

      {/* table list */}
      <div style={{ borderRadius: AX.r.lg, background: AX.charcoal, border:'1px solid rgba(255,255,255,.06)', overflow:'hidden' }}>
        <div style={{ display:'grid', gridTemplateColumns:'3fr 1.5fr 1fr 1fr 1fr 1.2fr', padding:'14px 20px', borderBottom:'1px solid rgba(255,255,255,.05)', fontSize: 10, color: AX.muted, letterSpacing:'.18em', textTransform:'uppercase', fontWeight:700 }}>
          <div>Table</div><div>Dealer</div><div>Seats</div><div>Min</div><div>Max</div><div style={{ textAlign:'right' }}>Action</div>
        </div>
        {liveRooms.map((r, i) => (
          <div key={r.id} style={{
            display:'grid', gridTemplateColumns:'3fr 1.5fr 1fr 1fr 1fr 1.2fr',
            padding:'12px 20px', alignItems:'center',
            borderBottom: i < liveRooms.length-1 ? '1px solid rgba(255,255,255,.04)' : 'none',
            transition:'background .15s',
          }}>
            <div style={{ display:'flex', gap: 12, alignItems:'center' }}>
              <div style={{ width: 44, height: 32, borderRadius: AX.r.sm, overflow:'hidden', flexShrink: 0,
                background:`radial-gradient(80% 80% at 30% 20%, oklch(0.5 0.15 ${r.hues[0]}), #080808)` }}>
                <div style={{ width: 8, height: 8, borderRadius:999, background:'#FF5566', boxShadow:'0 0 6px #FF5566', margin:'4px 0 0 4px' }}/>
              </div>
              <div>
                <div style={{ fontFamily: AX.display, fontSize: 14, color: AX.bone, letterSpacing:'.04em' }}>{r.title}</div>
                <div style={{ display:'flex', gap: 4, marginTop: 3 }}>
                  {r.badges.map((b) => <Badge key={b} tone={b} small>{b}</Badge>)}
                </div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: AX.pearl }}>{r.dealer}</div>
            <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.bone }}>{r.seats}</div>
            <div style={{ fontFamily: AX.mono, fontSize: 12, color: pal.primaryHi }}>${r.min}</div>
            <div style={{ fontFamily: AX.mono, fontSize: 12, color: pal.primaryHi }}>${fmt(r.max)}</div>
            <div style={{ display:'flex', gap: 6, justifyContent:'flex-end' }}>
              <AXButton size="sm" variant="ghost" icon="eye">Watch</AXButton>
              <AXButton size="sm" variant="primary">Join</AXButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── TOURNAMENTS SUB-PAGE ───────────────────────────────────
const DesktopTournaments = ({ setFlow }) => {
  const pal = useAXPalette();
  const [tab, setTab] = React.useState('active');
  const [countdown, setCountdown] = React.useState({ h: 4, m: 23, s: 12 });
  React.useEffect(() => {
    const i = setInterval(() => setCountdown((c) => {
      let s = c.s - 1, m = c.m, h = c.h;
      if (s < 0) { s = 59; m -= 1; }
      if (m < 0) { m = 59; h -= 1; }
      if (h < 0) { h = 0; m = 0; s = 0; }
      return { h, m, s };
    }), 1000);
    return () => clearInterval(i);
  }, []);
  const pad = (n) => String(n).padStart(2, '0');

  const tournaments = [
    { id:'t1', title:'MIDNIGHT GOLD', pool:250000, entries:4872, cap:10000, game:'Midas Touch', status:'active', ends:'4h 23m', my:'#128' },
    { id:'t2', title:'AURORA RUSH',    pool:80000,  entries:2140, cap:5000,  game:'Aurora',      status:'active', ends:'18h 44m', my:'#442' },
    { id:'t3', title:'VAULT BREAKER',  pool:40000,  entries:982,  cap:3000,  game:'Vault 7',     status:'active', ends:'1d 3h',   my:null },
    { id:'t4', title:'CINDER NIGHTS',  pool:25000,  entries:448,  cap:2000,  game:'Cinder City', status:'active', ends:'3d 12h',  my:null },
  ];

  const leaderboard = [
    { r:1,  name:'HighRoller__K',  score:184502, prize: 50000, pfp:'#' },
    { r:2,  name:'AuroraHunter',    score:158210, prize: 25000, pfp:'#' },
    { r:3,  name:'v3lvet',          score:142330, prize: 12500, pfp:'#' },
    { r:4,  name:'BananaChips',     score:121040, prize:  7500, pfp:'#' },
    { r:5,  name:'JackpotJester',   score:109882, prize:  5000, pfp:'#' },
    { r:6,  name:'OBSDN_99',        score: 98720, prize:  3000, pfp:'#' },
    { r:7,  name:'LadyLuck_42',     score: 91044, prize:  2000, pfp:'#' },
    { r:8,  name:'NovaStrike',      score: 84220, prize:  1500, pfp:'#' },
    { r:9,  name:'MidasHands',      score: 79100, prize:  1000, pfp:'#' },
    { r:10, name:'ZenithRider',     score: 72880, prize:   750, pfp:'#' },
  ];

  return (
    <div style={{ padding: '28px 32px', overflow:'auto', height:'100%', background: AX.obsidian }}>
      <PageHeader
        eyebrow="Prize pool · $2.4M this month"
        title="TOURNAMENTS"
        subtitle="Climb the leaderboard. Largest win multiplier wins. Buy-in or free entry."
        right={
          <div style={{ display:'flex', gap: 8 }}>
            <Segmented
              options={[{label:'Active',value:'active'},{label:'Upcoming',value:'upcoming'},{label:'Past',value:'past'}]}
              value={tab} onChange={setTab}
            />
          </div>
        }
      />

      {/* featured hero */}
      <div style={{ position:'relative', borderRadius: AX.r.xl, overflow:'hidden', marginBottom: 28,
        background:`
          radial-gradient(80% 80% at 90% 20%, rgba(${pal.glow},.35), transparent 55%),
          radial-gradient(60% 60% at 10% 90%, rgba(240,65,82,.18), transparent 55%),
          linear-gradient(180deg, #0B0A05, #050505)`,
        border:`1px solid rgba(${pal.glow},.2)`, padding: 32, display:'grid', gridTemplateColumns:'1.6fr 1fr', gap: 32,
      }}>
        <div>
          <Badge tone="live" small>LIVE · ENDING TONIGHT</Badge>
          <div style={{ fontFamily: AX.display, fontSize: 72, lineHeight:.95, marginTop: 12, letterSpacing:'.01em', color: AX.bone }}>
            MIDNIGHT <span className="ax-shimmer-text" style={{ '--ax-primary-lo': pal.primaryLo, '--ax-primary-hi': pal.primaryHi }}>GOLD</span>
          </div>
          <p style={{ color: AX.silver, fontSize: 13, marginTop: 12, maxWidth: 520, lineHeight: 1.6 }}>
            Biggest single-spin multiplier on Midas Touch wins the prize pool. Minimum bet $0.50. No buy-in.
          </p>
          <div style={{ display:'flex', gap: 28, marginTop: 22 }}>
            <div>
              <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase' }}>Prize pool</div>
              <div style={{ fontFamily: AX.display, fontSize: 44, color: pal.primaryHi, letterSpacing:'.01em', marginTop: 2 }}>$250,000</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase' }}>Entries</div>
              <div style={{ fontFamily: AX.display, fontSize: 44, color: AX.bone, marginTop: 2 }}>4,872</div>
              <div style={{ fontSize: 10, color: AX.silver, marginTop:2 }}>of 10,000 cap</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.16em', textTransform:'uppercase' }}>Your rank</div>
              <div style={{ fontFamily: AX.display, fontSize: 44, color: '#8FF0B8', marginTop: 2 }}>#128</div>
              <div style={{ fontSize: 10, color: AX.silver, marginTop:2 }}>↑ 14 since last hr</div>
            </div>
          </div>
          <div style={{ marginTop: 24, display:'flex', gap: 10 }}>
            <AXButton variant="primary" size="lg" pulse icon="bolt">Play Midas Touch</AXButton>
            <AXButton variant="ghost" size="lg" icon="trophy">Full rules</AXButton>
          </div>
        </div>

        {/* countdown */}
        <div style={{ display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'flex-end' }}>
          <div style={{ fontSize: 11, color: AX.muted, letterSpacing:'.2em', textTransform:'uppercase', marginBottom: 14 }}>Ends in</div>
          <div style={{ display:'flex', gap: 10 }}>
            {[
              { n: pad(countdown.h), l: 'HRS' },
              { n: pad(countdown.m), l: 'MIN' },
              { n: pad(countdown.s), l: 'SEC' },
            ].map((t) => (
              <div key={t.l} style={{
                width: 96, height: 96, borderRadius: AX.r.md,
                background: 'rgba(0,0,0,.5)', border:`1px solid rgba(${pal.glow},.3)`,
                display:'grid', placeItems:'center', position:'relative',
                boxShadow: `inset 0 0 20px rgba(${pal.glow},.08)`,
              }}>
                <div style={{ fontFamily: AX.display, fontSize: 54, color: pal.primaryHi, letterSpacing:'.04em', lineHeight: 1 }}>{t.n}</div>
                <div style={{ position:'absolute', bottom: 8, fontSize: 9, color: AX.muted, letterSpacing:'.18em', fontWeight:700 }}>{t.l}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, fontSize: 11, color: AX.silver }}>Progress: <b style={{ color: pal.primaryHi, fontFamily: AX.mono }}>48.7%</b> of entries</div>
          <div style={{ marginTop: 8, width: 320, height: 4, borderRadius: 999, background:'rgba(255,255,255,.06)', overflow:'hidden' }}>
            <div style={{ width:'48.7%', height:'100%', background: pal.gradient, boxShadow:`0 0 10px rgba(${pal.glow},.5)` }}/>
          </div>
        </div>
      </div>

      {/* main split: active list + leaderboard */}
      <div style={{ display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 20 }}>
        {/* active tournaments list */}
        <Panel title="Active Tournaments" padding={0} right={<span style={{ fontSize: 11, color: AX.muted, letterSpacing:'.14em' }}>{tournaments.length} LIVE</span>}>
          <div>
            {tournaments.map((t, i) => (
              <div key={t.id} style={{
                display:'grid', gridTemplateColumns:'1fr auto', gap: 16, padding: 18,
                borderBottom: i < tournaments.length-1 ? '1px solid rgba(255,255,255,.05)' : 'none',
                alignItems:'center',
              }}>
                <div>
                  <div style={{ display:'flex', gap: 8, alignItems:'center', marginBottom: 6 }}>
                    <Icon name="trophy" size={14} color={pal.primary}/>
                    <div style={{ fontFamily: AX.display, fontSize: 17, color: AX.bone, letterSpacing:'.04em' }}>{t.title}</div>
                    {t.my && <Badge tone="gold" small>Entered · {t.my}</Badge>}
                  </div>
                  <div style={{ display:'flex', gap: 16, fontSize: 11, color: AX.silver }}>
                    <div><span style={{ color: AX.muted }}>Game </span><span style={{ color: AX.bone }}>{t.game}</span></div>
                    <div><span style={{ color: AX.muted }}>Entries </span><span style={{ fontFamily: AX.mono, color: AX.bone }}>{t.entries}/{t.cap}</span></div>
                    <div><span style={{ color: AX.muted }}>Ends </span><span style={{ fontFamily: AX.mono, color: pal.primaryHi }}>{t.ends}</span></div>
                  </div>
                  <div style={{ marginTop: 10, width: '100%', maxWidth: 300, height: 3, background:'rgba(255,255,255,.06)', borderRadius: 999, overflow:'hidden' }}>
                    <div style={{ width: `${(t.entries/t.cap*100).toFixed(0)}%`, height:'100%', background: pal.gradient }}/>
                  </div>
                </div>
                <div style={{ textAlign:'right', display:'flex', flexDirection:'column', gap: 8, alignItems:'flex-end' }}>
                  <div>
                    <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.14em', textTransform:'uppercase' }}>Pool</div>
                    <div style={{ fontFamily: AX.display, fontSize: 22, color: pal.primaryHi }}>${(t.pool/1000).toFixed(0)}K</div>
                  </div>
                  <AXButton variant={t.my ? 'secondary' : 'primary'} size="sm">
                    {t.my ? 'Continue' : 'Enter free'}
                  </AXButton>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Leaderboard — Midnight Gold */}
        <Panel title="Midnight Gold · Leaderboard" padding={0}
          right={<span style={{ fontSize: 10, color: AX.muted, letterSpacing:'.14em' }}>UPDATED · LIVE</span>}>
          <div style={{ padding: '0 14px' }}>
            {leaderboard.map((row, i) => {
              const tiers = ['#FFE08A', '#D6D6D6', '#B07A2A'];
              const isTop = row.r <= 3;
              return (
                <div key={row.r} style={{
                  display:'grid', gridTemplateColumns:'32px 1fr auto auto',
                  gap: 12, alignItems:'center', padding:'12px 6px',
                  borderBottom: i < leaderboard.length-1 ? '1px solid rgba(255,255,255,.04)' : 'none',
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius:'50%',
                    background: isTop ? `linear-gradient(135deg, ${tiers[row.r-1]}, ${pal.primaryLo})` : 'rgba(255,255,255,.05)',
                    display:'grid', placeItems:'center',
                    fontFamily: AX.display, fontSize: 13, color: isTop ? AX.obsidian : AX.pearl,
                    border: isTop ? 'none' : '1px solid rgba(255,255,255,.08)',
                  }}>{row.r}</div>
                  <div>
                    <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.bone, fontWeight: 600 }}>{row.name}</div>
                    {isTop && <div style={{ fontSize: 9, color: tiers[row.r-1], letterSpacing:'.14em', marginTop: 2, fontWeight:700 }}>★ {row.r===1?'GOLD':row.r===2?'SILVER':'BRONZE'}</div>}
                  </div>
                  <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.pearl }}>×{(row.score/1000).toFixed(1)}K</div>
                  <div style={{ fontFamily: AX.mono, fontSize: 12, color: pal.primaryHi, minWidth: 60, textAlign:'right' }}>${(row.prize/1000).toFixed(row.prize<10000?1:0)}K</div>
                </div>
              );
            })}
            <div style={{ padding: '14px 6px', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop: '2px solid rgba(255,255,255,.08)' }}>
              <div style={{ display:'flex', gap: 12, alignItems:'center' }}>
                <div style={{ width: 28, height: 28, borderRadius:'50%', background: `rgba(${pal.glow},.2)`, border: `1px solid rgba(${pal.glow},.5)`, display:'grid', placeItems:'center', fontFamily: AX.display, fontSize: 11, color: pal.primaryHi }}>128</div>
                <div>
                  <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.bone, fontWeight: 600 }}>you</div>
                  <div style={{ fontSize: 9, color: AX.muted, letterSpacing:'.14em', marginTop: 2 }}>↑14 SINCE 1H AGO</div>
                </div>
              </div>
              <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.pearl }}>×24.3K</div>
              <div style={{ fontFamily: AX.mono, fontSize: 12, color: AX.silver }}>—</div>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
};

Object.assign(window, { DesktopSlots, DesktopLive, DesktopTournaments });
