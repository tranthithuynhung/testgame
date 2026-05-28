// AXclusive — App root. Mounts DesignCanvas with sections for device flows.

function FrameShell({ width, height, children, radius = 12 }) {
  return (
    <div style={{
      width, height, borderRadius: radius, overflow:'hidden',
      background: AX.obsidian, fontFamily: AX.body, color: AX.bone,
      position:'relative', boxShadow:'0 20px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.04)',
    }}>{children}</div>
  );
}

function DesktopShell({ children, active='lobby', setActive = () => {}, user, onDeposit, onLogin }) {
  return (
    <FrameShell width={DESKTOP_W} height={DESKTOP_H}>
      <div style={{ display:'flex', height:'100%' }}>
        <DesktopSidebar active={active} setActive={setActive}/>
        <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
          <DesktopTopBar user={user} onDeposit={onDeposit} onLogin={onLogin}/>
          <div style={{ flex:1, minHeight:0 }}>{children}</div>
        </div>
      </div>
    </FrameShell>
  );
}

function DesktopLobbyDemo({ initial }) {
  const [flow, setFlow] = React.useState(initial || { screen:'lobby', user:{ name:'Jordan', balance: 412.80, bonus: 50 } });
  const screens = {
    lobby:    <DesktopLobby user={flow.user} setFlow={setFlow}/>,
    register: <DesktopRegister setFlow={setFlow}/>,
    login:    <DesktopLogin setFlow={setFlow}/>,
    deposit:  <DesktopDeposit user={flow.user} setFlow={setFlow}/>,
    game:     <DesktopGameLaunch user={flow.user} setFlow={setFlow}/>,
  };
  return (
    <DesktopShell
      user={flow.user}
      onDeposit={() => setFlow({ ...flow, screen:'deposit' })}
      onLogin={() => setFlow({ screen:'register' })}
    >
      {screens[flow.screen]}
    </DesktopShell>
  );
}

function StaticDesktop({ screen, user = { name:'Jordan', balance: 412.80, bonus: 0 }, withJackpot = false, noUser = false }) {
  const setFlow = () => {};
  const u = noUser ? null : user;
  const [showJ, setShowJ] = React.useState(withJackpot);
  const content = {
    lobby:    <DesktopLobby user={u} setFlow={setFlow}/>,
    register: <DesktopRegister setFlow={setFlow}/>,
    login:    <DesktopLogin setFlow={setFlow}/>,
    deposit:  <DesktopDeposit user={u || { balance: 0 }} setFlow={setFlow}/>,
    game:     <DesktopGameLaunch user={u} setFlow={setFlow}/>,
  }[screen];
  return (
    <DesktopShell user={u} onLogin={()=>{}} onDeposit={()=>{}}>
      {content}
      {showJ && <JackpotOverlay onDismiss={() => setShowJ(false)}/>}
    </DesktopShell>
  );
}

function App() {
  const { open: tweaksOpen, setOpen: setTweaksOpen } = useEditMode();

  return (
    <>
      <DesignCanvas>
        <DCSection id="intro" title="AXclusive · iGaming Design System" subtitle="Original brand · dark-mode · luxury gold + electric cyan · desktop-first responsive flow">
          <DCArtboard id="pitch" label="Cover" width={900} height={540}>
            <div style={{ width:'100%', height:'100%', background: AX.obsidian, padding: 48, color: AX.bone, fontFamily: AX.body, position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', inset:0, background:'radial-gradient(60% 80% at 85% 15%, rgba(232,185,75,.22), transparent 60%), radial-gradient(50% 60% at 10% 90%, rgba(52,225,232,.15), transparent 60%)' }}/>
              <div style={{ position:'relative' }}>
                <AXLogo size={20}/>
                <div style={{ fontFamily: AX.display, fontSize: 96, lineHeight: .9, letterSpacing:'.01em', marginTop: 40 }}>
                  INSIDE THE<br/>
                  <span className="ax-shimmer-text" style={{ '--ax-primary-lo':'#9A7A1E', '--ax-primary-hi':'#FFE08A' }}>HOUSE EDGE.</span>
                </div>
                <p style={{ fontSize: 16, color: AX.silver, maxWidth: 620, marginTop: 24, lineHeight:1.6 }}>
                  A premium iGaming interface system. Original brand, dark obsidian base, luxury gold primary with electric cyan secondary.
                  Rendered across Desktop (1440), Tablet (768), and Mobile (375) with a full 8-screen Register → Deposit → Browse → Play flow, plus motion spec.
                </p>
                <div style={{ display:'flex', gap: 40, marginTop: 40 }}>
                  {[{n:'8', l:'SCREENS'},{n:'3', l:'DEVICES'},{n:'12', l:'MOTION SPECS'},{n:'4', l:'ACCENT PALETTES'}].map((s)=>(
                    <div key={s.l}>
                      <div style={{ fontFamily: AX.display, fontSize: 48, color:'#FFE08A' }}>{s.n}</div>
                      <div style={{ fontSize: 10, color: AX.muted, letterSpacing:'.2em' }}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ position:'absolute', bottom: 0, right: 0, fontSize: 10, color: AX.muted, letterSpacing:'.2em', textTransform:'uppercase' }}>Mock brand · 18+ · play responsibly</div>
              </div>
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection id="live-demo" title="Live interactive demo" subtitle="Fully clickable desktop flow — Register → Deposit → Lobby → Game → Jackpot">
          <DCArtboard id="interactive" label="Desktop · Live flow" width={DESKTOP_W} height={DESKTOP_H}>
            <DesktopLobbyDemo initial={{ screen:'lobby', user:{ name:'Jordan', balance: 412.80 } }}/>
          </DCArtboard>
        </DCSection>

        <DCSection id="desktop-flow" title="Desktop flow · 1440×900" subtitle="Every screen in the Register → Deposit → Browse → Play journey">
          <DCArtboard id="d-register" label="01 · Registration (Step 1)" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="register" noUser/>
          </DCArtboard>
          <DCArtboard id="d-login" label="02 · Login" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="login" noUser/>
          </DCArtboard>
          <DCArtboard id="d-deposit" label="03 · Quick Deposit" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="deposit" user={{ name:'Jordan', balance: 0 }}/>
          </DCArtboard>
          <DCArtboard id="d-lobby-new" label="04 · Lobby (logged in)" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="lobby" user={{ name:'Jordan', balance: 3100.00 }}/>
          </DCArtboard>
          <DCArtboard id="d-game" label="05 · Game Launch · Aurora" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="game" user={{ name:'Jordan', balance: 3100.00 }}/>
          </DCArtboard>
          <DCArtboard id="d-jackpot" label="06 · Jackpot Win" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="game" user={{ name:'Jordan', balance: 3100.00 }} withJackpot/>
          </DCArtboard>
          <DCArtboard id="d-lobby-anon" label="07 · Lobby (anonymous)" width={DESKTOP_W} height={DESKTOP_H}>
            <StaticDesktop screen="lobby" noUser/>
          </DCArtboard>
        </DCSection>

        <DCSection id="desktop-subpages" title="Desktop sub-pages · deep catalog" subtitle="Slots filterable catalog · Live casino rooms · Tournaments leaderboard">
          <DCArtboard id="d-slots" label="08 · Slots catalog" width={DESKTOP_W} height={DESKTOP_H}>
            <DesktopShell user={{ name:'Jordan', balance: 3100.00 }} active="slots" onLogin={()=>{}} onDeposit={()=>{}}>
              <DesktopSlots setFlow={()=>{}}/>
            </DesktopShell>
          </DCArtboard>
          <DCArtboard id="d-live" label="09 · Live casino" width={DESKTOP_W} height={DESKTOP_H}>
            <DesktopShell user={{ name:'Jordan', balance: 3100.00 }} active="live" onLogin={()=>{}} onDeposit={()=>{}}>
              <DesktopLive setFlow={()=>{}}/>
            </DesktopShell>
          </DCArtboard>
          <DCArtboard id="d-tournaments" label="10 · Tournaments" width={DESKTOP_W} height={DESKTOP_H}>
            <DesktopShell user={{ name:'Jordan', balance: 3100.00 }} active="tournaments" onLogin={()=>{}} onDeposit={()=>{}}>
              <DesktopTournaments setFlow={()=>{}}/>
            </DesktopShell>
          </DCArtboard>
        </DCSection>

        <DCSection id="mobile-flow" title="Mobile flow · 375×812" subtitle="Sticky bottom nav · bottom-sheet deposit · off-canvas menu">
          <DCArtboard id="m-lobby" label="01 · Lobby" width={MOBILE_W} height={MOBILE_H}>
            <FrameShell width={MOBILE_W} height={MOBILE_H} radius={32}>
              <MobileLobby user={{ balance: 412.80 }} setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
          <DCArtboard id="m-register" label="02 · Register" width={MOBILE_W} height={MOBILE_H}>
            <FrameShell width={MOBILE_W} height={MOBILE_H} radius={32}>
              <MobileRegister setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
          <DCArtboard id="m-deposit" label="03 · Bottom-sheet deposit" width={MOBILE_W} height={MOBILE_H}>
            <FrameShell width={MOBILE_W} height={MOBILE_H} radius={32}>
              <MobileDeposit user={{ balance: 0 }} setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
          <DCArtboard id="m-game" label="04 · Game · portrait" width={MOBILE_W} height={MOBILE_H}>
            <FrameShell width={MOBILE_W} height={MOBILE_H} radius={32}>
              <MobileGame user={{ balance: 3100 }} setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
          <DCArtboard id="m-menu" label="05 · Off-canvas menu" width={MOBILE_W} height={MOBILE_H}>
            <FrameShell width={MOBILE_W} height={MOBILE_H} radius={32}>
              <MobileMenu setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
        </DCSection>

        <DCSection id="tablet-flow" title="Tablet · 768×1024" subtitle="Icon-only sidebar · 3-col grid">
          <DCArtboard id="t-lobby" label="Tablet lobby" width={TABLET_W} height={TABLET_H}>
            <FrameShell width={TABLET_W} height={TABLET_H} radius={20}>
              <TabletLobby user={{ balance: 412.80 }} setFlow={()=>{}}/>
            </FrameShell>
          </DCArtboard>
        </DCSection>

        <DCSection id="system" title="Tokens, motion & components" subtitle="8pt spacing · Anton + Inter + JetBrains Mono · 12-spec motion sheet">
          <DCArtboard id="spec" label="Design tokens & motion specs" width={1400} height={1640}>
            <MotionSpec/>
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel visible={tweaksOpen} onClose={() => setTweaksOpen(false)}/>
    </>
  );
}

// CSS keyframes that missed injection in tokens (spin — used for loading)
(function(){
  if (document.getElementById('ax-spin')) return;
  const s = document.createElement('style'); s.id='ax-spin';
  s.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
  document.head.appendChild(s);
})();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
