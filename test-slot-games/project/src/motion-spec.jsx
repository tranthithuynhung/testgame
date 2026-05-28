// AXclusive — Motion specification sheet

const MotionSpec = () => {
  const pal = useAXPalette();
  const rows = [
    { name:'CTA hover / press', duration:'150ms', easing:'ease-out', delta:'scale(1.02), y(-1)' },
    { name:'CTA pulsing glow', duration:'2400ms loop', easing:'ease-in-out', delta:'shadow spread 0→6px' },
    { name:'Game card hover', duration:'250ms', easing:'ease-out (0.16,1,0.3,1)', delta:'scale(1.05), glow on' },
    { name:'Play Now overlay slide', duration:'250ms', easing:'ease-out', delta:'y(+40→0), opacity 0→1' },
    { name:'Staggered card entry', duration:'550ms · 50ms stagger', easing:'ease-out', delta:'y(16→0), opacity 0→1' },
    { name:'Modal fade-in (desktop)', duration:'250ms', easing:'ease-in-out', delta:'scale(.96→1), opacity 0→1' },
    { name:'Bottom sheet (mobile)', duration:'420ms', easing:'cubic-bezier(.34,1.56,.64,1)', delta:'y(100%→0)' },
    { name:'Reel spin', duration:'900–1100ms', easing:'ease-in, ease-out', delta:'blur 6px · y translate' },
    { name:'Win reveal (BIG WIN)', duration:'720ms', easing:'spring bounce', delta:'scale(0→1.1→1)' },
    { name:'Jackpot count-up', duration:'1800ms', easing:'linear tick 30ms', delta:'digit flip' },
    { name:'Confetti particle', duration:'2000–3200ms stagger', easing:'ease-out', delta:'y(420px), rotate 540°' },
    { name:'Page transition', duration:'250ms', easing:'ease-in-out', delta:'crossfade + y(12→0)' },
  ];
  const tokens = [
    { name:'obsidian', value:'#050505', tone:'dark' },
    { name:'charcoal', value:'#0F0F0F', tone:'dark' },
    { name:'coal',     value:'#161616', tone:'dark' },
    { name:'smoke',    value:'#1F1F1F', tone:'dark' },
    { name:'gold ∙ primary',   value:'#E8B94B', tone:'accent' },
    { name:'gold ∙ hi', value:'#FFE08A', tone:'accent' },
    { name:'gold ∙ lo', value:'#9A7A1E', tone:'accent' },
    { name:'cyan ∙ secondary', value:'#34E1E8', tone:'accent' },
    { name:'success', value:'#3DD68C', tone:'state' },
    { name:'danger',  value:'#F04152', tone:'state' },
    { name:'warn',    value:'#FFB84A', tone:'state' },
    { name:'silver',  value:'#9A9A9A', tone:'text' },
    { name:'pearl',   value:'#D6D6D6', tone:'text' },
    { name:'bone',    value:'#F2EFE9', tone:'text' },
  ];
  const typeScale = [
    { name:'Display 96', fs:96, fam:'Anton', desc:'Hero / jackpot figures' },
    { name:'Display 56', fs:56, fam:'Anton', desc:'Page headers' },
    { name:'Display 32', fs:32, fam:'Anton', desc:'Section heads' },
    { name:'Display 20', fs:20, fam:'Anton', desc:'Rail titles' },
    { name:'Body 14',    fs:14, fam:'Inter', desc:'Default body' },
    { name:'Body 12',    fs:12, fam:'Inter', desc:'Meta / labels' },
    { name:'Mono 13',    fs:13, fam:'JetBrains Mono', desc:'Balances / figures' },
  ];
  const spacing = [1,2,3,4,6,8,10,12,16,20];
  return (
    <div style={{ width: 1400, padding: 32, background: AX.obsidian, color: AX.bone, fontFamily: AX.body }}>
      <div style={{ display:'flex', alignItems:'baseline', gap: 14, marginBottom: 24 }}>
        <h2 style={{ fontFamily: AX.display, fontSize: 44, margin:0, letterSpacing:'.02em' }}>DESIGN TOKENS & MOTION</h2>
        <div style={{ fontSize: 12, color: AX.muted, letterSpacing:'.14em' }}>· 8PT SYSTEM · CUBIC-BEZIER(0.16, 1, 0.3, 1) DEFAULT</div>
      </div>

      {/* Colors */}
      <Panel title="Color Tokens" padding={20} style={{ marginBottom: 20 }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap: 10 }}>
          {tokens.map((t) => (
            <div key={t.name} style={{ display:'flex', flexDirection:'column', gap: 6 }}>
              <div style={{ height: 70, borderRadius: AX.r.md, background: t.value, border:'1px solid rgba(255,255,255,.06)' }}/>
              <div style={{ fontSize: 11, color: AX.pearl, fontFamily: AX.body, fontWeight: 600 }}>{t.name}</div>
              <div style={{ fontSize: 10, color: AX.muted, fontFamily: AX.mono }}>{t.value}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Typography */}
      <Panel title="Typography" padding={20} style={{ marginBottom: 20 }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 12 }}>
          {typeScale.map((t) => (
            <div key={t.name} style={{ display:'grid', gridTemplateColumns:'120px 1fr 120px', gap: 16, alignItems:'baseline', paddingBottom: 10, borderBottom:'1px solid rgba(255,255,255,.04)' }}>
              <div style={{ fontSize: 10, color: AX.muted, fontFamily: AX.mono, letterSpacing:'.12em' }}>{t.name}</div>
              <div style={{ fontFamily: t.fam === 'Anton' ? AX.display : t.fam === 'JetBrains Mono' ? AX.mono : AX.body, fontSize: Math.min(t.fs, 56), color: AX.bone, letterSpacing: t.fam==='Anton'?'.02em':'0' }}>
                AXclusive · 1,284,502.33
              </div>
              <div style={{ fontSize: 11, color: AX.silver }}>{t.desc}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Spacing */}
      <Panel title="Spacing (4pt base)" padding={20} style={{ marginBottom: 20 }}>
        <div style={{ display:'flex', gap: 14, alignItems:'flex-end' }}>
          {spacing.map((s) => (
            <div key={s} style={{ textAlign:'center' }}>
              <div style={{ width: s*4, height: s*4, background: pal.primary, borderRadius: 2, margin:'0 auto' }}/>
              <div style={{ fontSize: 10, color: AX.muted, fontFamily: AX.mono, marginTop: 6 }}>{s*4}px · s{s}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Motion table */}
      <Panel title="Motion & Micro-Interactions" padding={20} style={{ marginBottom: 20 }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize: 12 }}>
          <thead>
            <tr style={{ color: AX.muted, fontSize: 10, letterSpacing:'.14em', textTransform:'uppercase' }}>
              <th style={{ textAlign:'left', padding:'8px 6px', borderBottom:'1px solid rgba(255,255,255,.08)' }}>Interaction</th>
              <th style={{ textAlign:'left', padding:'8px 6px', borderBottom:'1px solid rgba(255,255,255,.08)' }}>Duration</th>
              <th style={{ textAlign:'left', padding:'8px 6px', borderBottom:'1px solid rgba(255,255,255,.08)' }}>Easing</th>
              <th style={{ textAlign:'left', padding:'8px 6px', borderBottom:'1px solid rgba(255,255,255,.08)' }}>Delta</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name}>
                <td style={{ padding:'10px 6px', borderBottom:'1px solid rgba(255,255,255,.04)', color: AX.bone, fontWeight: 600 }}>{r.name}</td>
                <td style={{ padding:'10px 6px', borderBottom:'1px solid rgba(255,255,255,.04)', color: pal.primaryHi, fontFamily: AX.mono }}>{r.duration}</td>
                <td style={{ padding:'10px 6px', borderBottom:'1px solid rgba(255,255,255,.04)', color: AX.silver, fontFamily: AX.mono, fontSize: 11 }}>{r.easing}</td>
                <td style={{ padding:'10px 6px', borderBottom:'1px solid rgba(255,255,255,.04)', color: AX.pearl, fontFamily: AX.mono, fontSize: 11 }}>{r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>

      {/* Grid breakpoints */}
      <Panel title="Responsive Grid" padding={20} style={{ marginBottom: 20 }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 16 }}>
          {[
            { name:'DESKTOP', w:'1440px', cols:12, grid:6, side:'260px sidebar' },
            { name:'TABLET',  w:'768px',  cols:8,  grid:4, side:'68px icon rail' },
            { name:'MOBILE',  w:'375px',  cols:4,  grid:2, side:'off-canvas menu' },
          ].map((b) => (
            <div key={b.name} style={{ padding: 18, borderRadius: AX.r.md, background: AX.coal, border:'1px solid rgba(255,255,255,.06)' }}>
              <div style={{ fontFamily: AX.display, fontSize: 22, color: pal.primaryHi, letterSpacing:'.1em' }}>{b.name}</div>
              <div style={{ fontFamily: AX.mono, fontSize: 11, color: AX.silver, marginTop: 4 }}>{b.w}</div>
              <div style={{ display:'grid', gridTemplateColumns:`repeat(${b.cols}, 1fr)`, gap: 3, marginTop: 12 }}>
                {Array.from({length: b.cols}).map((_, i) => <div key={i} style={{ height: 40, background:`rgba(${pal.glow},.12)`, borderRadius: 3 }}/>)}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: AX.pearl }}>Game grid: <b style={{ color: pal.primaryHi, fontFamily: AX.mono }}>{b.grid}/row</b></div>
              <div style={{ fontSize: 11, color: AX.silver }}>Nav: {b.side}</div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Tailwind snippet */}
      <Panel title="Tailwind CSS Snippet — Responsive Grid + Floating Mobile Nav" padding={0} style={{ marginBottom: 20 }}>
        <pre style={{ margin: 0, padding: 22, fontFamily: AX.mono, fontSize: 12, color: AX.pearl, lineHeight: 1.6, overflow:'auto', background:'#07070A' }}>
{`<!-- Responsive Game Grid -->
<div class="grid gap-3
            grid-cols-2         /* mobile   :   2 */
            sm:grid-cols-3      /* 640+     :   3 */
            md:grid-cols-4      /* 768+     :   4 (tablet) */
            lg:grid-cols-6      /* 1024+    :   6 */
            xl:grid-cols-8      /* 1280+    :   8 (desktop) */">
  <!-- <SlotCard/> × N  -->
</div>

/* Floating Mobile Bottom Nav */
<nav class="fixed inset-x-0 bottom-0 lg:hidden
            backdrop-blur-xl bg-black/80
            border-t border-white/5
            px-3 pt-2.5 pb-[22px]
            flex items-end justify-around gap-1">
  <!-- four icon buttons + one elevated CTA -->
  <button class="flex flex-col items-center gap-1 text-neutral-500">…</button>
  <button class="-mb-2 size-14 rounded-full
                 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700
                 shadow-[0_0_24px_rgba(232,185,75,.55)]
                 ring-4 ring-black">
    <!-- deposit icon -->
  </button>
</nav>`}
        </pre>
      </Panel>

      {/* Components directory */}
      <Panel title="Component Architecture" padding={20}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 14 }}>
          {[
            { name:'AXButton', notes:'primary | secondary | ghost | danger · sm/md/lg/xl · pulse' },
            { name:'AXInput',  notes:'icon left, right slot, error/hint' },
            { name:'Chip',     notes:'toggle filter · sm/md · with icon' },
            { name:'Badge',    notes:'gold | live | new | hot | slate' },
            { name:'Segmented',notes:'tabbed selector · pill-enclosed' },
            { name:'Panel',    notes:'titled card · right-aligned actions' },
            { name:'GameCover',notes:'procedural · motif × hue duo · badges' },
            { name:'GameTile', notes:'hover play overlay · glow lift' },
            { name:'GameRail', notes:'stagger-entry horizontal scroller' },
            { name:'Sidebar',  notes:'desktop 260 · tablet 68 icon · mobile off-canvas' },
            { name:'Deposit Widget', notes:'sidebar (D) · modal (T) · bottom sheet (M)' },
            { name:'Jackpot Overlay', notes:'count-up + confetti + sweep + coin burst' },
          ].map((c) => (
            <div key={c.name} style={{ padding: 14, borderRadius: AX.r.md, background: AX.coal, border:'1px solid rgba(255,255,255,.06)' }}>
              <div style={{ fontFamily: AX.display, fontSize: 15, color: pal.primaryHi, letterSpacing:'.1em' }}>{c.name.toUpperCase()}</div>
              <div style={{ fontSize: 11, color: AX.silver, marginTop: 4, fontFamily: AX.body }}>{c.notes}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
};

Object.assign(window, { MotionSpec });
