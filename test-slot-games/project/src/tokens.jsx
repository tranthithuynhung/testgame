// AXclusive design tokens — shared across all device frames
// Dark-mode first, luxury gold + electric cyan accent system.

const AX = {
  // Base colors
  obsidian:  '#050505',
  charcoal:  '#0F0F0F',
  coal:      '#161616',
  smoke:     '#1F1F1F',
  ash:       '#2A2A2A',
  dim:       '#3A3A3A',
  muted:     '#6B6B6B',
  silver:    '#9A9A9A',
  pearl:     '#D6D6D6',
  bone:      '#F2EFE9',

  // Accent palettes (controlled by Tweaks)
  palettes: {
    gold: {
      name: 'Luxury Gold',
      primary:     '#E8B94B',
      primaryHi:   '#FFE08A',
      primaryLo:   '#9A7A1E',
      secondary:   '#34E1E8',   // electric cyan
      gradient:    'linear-gradient(135deg, #FFE08A 0%, #E8B94B 45%, #9A7A1E 100%)',
      gradientSoft:'linear-gradient(135deg, rgba(255,224,138,.18), rgba(154,122,30,.04))',
      glow:        '232,185,75',
      textOnPrimary:'#1A1205',
    },
    neon: {
      name: 'Electric Neon',
      primary:     '#34E1E8',
      primaryHi:   '#8AF7FB',
      primaryLo:   '#0E7A7E',
      secondary:   '#FF3AC1',
      gradient:    'linear-gradient(135deg, #8AF7FB 0%, #34E1E8 45%, #0E7A7E 100%)',
      gradientSoft:'linear-gradient(135deg, rgba(52,225,232,.18), rgba(14,122,126,.04))',
      glow:        '52,225,232',
      textOnPrimary:'#04161A',
    },
    crimson: {
      name: 'Crimson High-Roller',
      primary:     '#F04152',
      primaryHi:   '#FF8593',
      primaryLo:   '#8A0F1D',
      secondary:   '#E8B94B',
      gradient:    'linear-gradient(135deg, #FF8593 0%, #F04152 45%, #8A0F1D 100%)',
      gradientSoft:'linear-gradient(135deg, rgba(240,65,82,.18), rgba(138,15,29,.04))',
      glow:        '240,65,82',
      textOnPrimary:'#1A0508',
    },
    emerald: {
      name: 'Emerald Felt',
      primary:     '#3DD68C',
      primaryHi:   '#8FF0B8',
      primaryLo:   '#1A6B44',
      secondary:   '#E8B94B',
      gradient:    'linear-gradient(135deg, #8FF0B8 0%, #3DD68C 45%, #1A6B44 100%)',
      gradientSoft:'linear-gradient(135deg, rgba(61,214,140,.18), rgba(26,107,68,.04))',
      glow:        '61,214,140',
      textOnPrimary:'#041A0E',
    },
  },

  // State colors
  success: '#3DD68C',
  warn:    '#FFB84A',
  danger:  '#F04152',
  info:    '#4AA8FF',

  // Spacing (8pt)
  s: (n) => `${n * 4}px`,

  // Radius
  r: { xs: 4, sm: 6, md: 10, lg: 14, xl: 20, pill: 999 },

  // Type
  display: `'Anton', 'Impact', sans-serif`,
  body:    `'Inter', -apple-system, sans-serif`,
  mono:    `'JetBrains Mono', ui-monospace, monospace`,

  // Motion
  ease: {
    out:   'cubic-bezier(0.16, 1, 0.3, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    bounce:'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  dur: { fast: 150, base: 250, slow: 420, epic: 720 },
};

// Active palette resolver (Tweaks-aware)
function useAXPalette() {
  const [pal, setPal] = React.useState(() => window.AX_TWEAKS?.accent || 'gold');
  React.useEffect(() => {
    const onMsg = (e) => {
      if (e.data?.type === '__edit_mode_apply' && e.data.edits?.accent) {
        setPal(e.data.edits.accent);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);
  return { key: pal, ...AX.palettes[pal] };
}

// Glow helper — returns box-shadow string tuned by intensity Tweak
function axGlow(rgb, intensity = 'medium', mult = 1) {
  if (intensity === 'off') return 'none';
  const levels = {
    subtle: [`0 0 0 1px rgba(${rgb},.25)`, `0 0 12px rgba(${rgb},.18)`],
    medium: [`0 0 0 1px rgba(${rgb},.35)`, `0 0 18px rgba(${rgb},.32)`, `0 0 44px rgba(${rgb},.15)`],
    intense:[`0 0 0 1.5px rgba(${rgb},.6)`, `0 0 24px rgba(${rgb},.5)`, `0 0 60px rgba(${rgb},.28)`],
  };
  const lv = levels[intensity] || levels.medium;
  return lv.map((s) => s.replace(/([0-9.]+)\)$/, (m, n) => (parseFloat(n) * mult).toFixed(3) + ')')).join(',');
}

// Global CSS injection — fonts + keyframes + utility classes
(function injectAX() {
  if (document.getElementById('ax-globals')) return;
  const s = document.createElement('style');
  s.id = 'ax-globals';
  s.textContent = `
    .ax { font-family: ${AX.body}; color: ${AX.pearl}; }
    .ax-display { font-family: ${AX.display}; letter-spacing: .02em; }
    .ax-mono { font-family: ${AX.mono}; }

    /* Pulsing glow on primary CTAs */
    @keyframes ax-pulse-gold {
      0%,100% { box-shadow: 0 0 0 0 rgba(var(--ax-glow),.55), 0 0 18px rgba(var(--ax-glow),.35); }
      50%     { box-shadow: 0 0 0 6px rgba(var(--ax-glow),0), 0 0 28px rgba(var(--ax-glow),.55); }
    }
    .ax-pulse { animation: ax-pulse-gold 2.4s ${AX.ease.inOut} infinite; }

    /* Stagger entrance */
    @keyframes ax-fade-up {
      from { opacity: 0; transform: translateY(16px) scale(.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    .ax-enter { animation: ax-fade-up .55s ${AX.ease.out} both; }

    /* Shimmer across gold surfaces */
    @keyframes ax-shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .ax-shimmer-text {
      background: linear-gradient(90deg, var(--ax-primary-lo) 0%, var(--ax-primary-hi) 50%, var(--ax-primary-lo) 100%);
      background-size: 200% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: ax-shimmer 3.2s linear infinite;
    }

    /* Coin/particle spinner for jackpot */
    @keyframes ax-rise {
      0%   { transform: translateY(0) scale(0); opacity: 0; }
      20%  { opacity: 1; }
      100% { transform: translateY(-320px) scale(1); opacity: 0; }
    }

    /* Scanline loading */
    @keyframes ax-scan {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    /* Hover lift for cards */
    .ax-tile { transition: transform ${AX.dur.base}ms ${AX.ease.out}, box-shadow ${AX.dur.base}ms ${AX.ease.out}; }
    .ax-tile:hover { transform: translateY(-4px) scale(1.04); }

    /* Scroll-area polish */
    .ax-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
    .ax-scroll::-webkit-scrollbar-thumb { background: rgba(255,255,255,.1); border-radius: 3px; }
    .ax-scroll::-webkit-scrollbar-track { background: transparent; }

    /* Thin vertical marquee */
    @keyframes ax-ticker {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    /* Jackpot digit flip */
    @keyframes ax-count {
      from { transform: translateY(100%); opacity: 0; }
      to   { transform: translateY(0); opacity: 1; }
    }

    /* Glass blur helper */
    .ax-glass {
      background: linear-gradient(180deg, rgba(255,255,255,.06) 0%, rgba(255,255,255,.02) 100%);
      backdrop-filter: blur(18px) saturate(1.2);
      -webkit-backdrop-filter: blur(18px) saturate(1.2);
      border: 1px solid rgba(255,255,255,.08);
    }

    /* Confetti piece */
    @keyframes ax-confetti {
      0%   { transform: translate(0,0) rotate(0deg); opacity: 1; }
      100% { transform: translate(var(--tx,0), 420px) rotate(var(--tr, 540deg)); opacity: 0; }
    }

    /* Shine sweep on win overlay */
    @keyframes ax-sweep {
      0% { transform: translateX(-120%) skewX(-18deg); }
      100% { transform: translateX(220%) skewX(-18deg); }
    }
  `;
  document.head.appendChild(s);
})();

Object.assign(window, { AX, useAXPalette, axGlow });
