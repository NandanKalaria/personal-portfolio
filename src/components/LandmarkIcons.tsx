/* Thin-line SVG illustrations for each city landmark */

type Props = { className?: string }

export function LakshmiVilasPalace({ className }: Props) {
  return (
    <svg viewBox="0 0 110 72" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-label="Lakshmi Vilas Palace, Vadodara">
      <line x1="0" y1="70" x2="110" y2="70" strokeWidth="0.8" />
      {/* Far-left minaret */}
      <rect x="2" y="28" width="7" height="42" />
      <path d="M2,28 Q5.5,18 9,28 Z" fill="currentColor" stroke="none" />
      <line x1="5.5" y1="18" x2="5.5" y2="14" />
      <circle cx="5.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
      {/* Left wing */}
      <rect x="9" y="42" width="26" height="28" />
      <path d="M9,42 Q22,28 35,42" />
      <path d="M16,70 Q22,60 28,70" strokeWidth="1" />
      <line x1="14" y1="54" x2="14" y2="70" strokeWidth="0.7" />
      <line x1="20" y1="54" x2="20" y2="70" strokeWidth="0.7" />
      <line x1="26" y1="54" x2="26" y2="70" strokeWidth="0.7" />
      {/* Central body */}
      <rect x="35" y="18" width="40" height="52" />
      <path d="M35,18 Q55,0 75,18" />
      <line x1="55" y1="0" x2="55" y2="-4" />
      <circle cx="55" cy="-5" r="1.8" fill="currentColor" stroke="none" />
      <path d="M46,70 Q55,54 64,70" />
      <path d="M39,34 Q43,26 47,34" strokeWidth="1" />
      <path d="M63,34 Q67,26 71,34" strokeWidth="1" />
      <line x1="43" y1="44" x2="43" y2="70" strokeWidth="0.7" />
      <line x1="50" y1="44" x2="50" y2="54" strokeWidth="0.7" />
      <line x1="60" y1="44" x2="60" y2="54" strokeWidth="0.7" />
      <line x1="67" y1="44" x2="67" y2="70" strokeWidth="0.7" />
      {/* Right wing */}
      <rect x="75" y="42" width="26" height="28" />
      <path d="M75,42 Q88,28 101,42" />
      <path d="M82,70 Q88,60 94,70" strokeWidth="1" />
      <line x1="80" y1="54" x2="80" y2="70" strokeWidth="0.7" />
      <line x1="86" y1="54" x2="86" y2="70" strokeWidth="0.7" />
      <line x1="92" y1="54" x2="92" y2="70" strokeWidth="0.7" />
      {/* Far-right minaret */}
      <rect x="101" y="28" width="7" height="42" />
      <path d="M101,28 Q104.5,18 108,28 Z" fill="currentColor" stroke="none" />
      <line x1="104.5" y1="18" x2="104.5" y2="14" />
      <circle cx="104.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function SaguaroCactus({ className }: Props) {
  return (
    <svg viewBox="0 0 60 80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-label="Saguaro Cactus, Tucson">
      <line x1="10" y1="78" x2="50" y2="78" strokeWidth="0.8" />
      <path d="M26,78 Q24,60 24,40 Q24,20 30,18 Q36,20 36,40 Q36,60 34,78" />
      <path d="M25,45 Q18,45 16,38 Q14,30 16,28 Q18,26 20,28 Q22,30 24,38" />
      <path d="M35,52 Q42,52 44,44 Q46,36 44,34 Q42,32 40,34 Q38,36 36,44" />
      <line x1="29" y1="25" x2="29" y2="70" strokeWidth="0.5" strokeDasharray="3 4" />
    </svg>
  )
}

/* ─── Golden Gate Bridge ───────────────────────────────────────────────────
   International Orange — the real bridge color.
   Two-leg Art Deco towers, catenary cable, dense suspender hangers.
──────────────────────────────────────────────────────────────────────────── */
const BRIDGE_ORANGE = '#C0472A'

export function GoldenGateBridge({ className }: Props) {
  // Geometry
  const W = 240
  const deckY = 70
  const towerTopY = 6
  const ltX = 68          // left tower centre
  const rtX = 172         // right tower centre
  const legW = 5
  const gap = 8           // gap between two legs of same tower
  const span = rtX - ltX  // 104
  const sag = 42          // mid-span cable droop

  // Parabolic cable height between towers
  const cableY = (x: number) => {
    const t = (x - ltX) / span
    return towerTopY + sag * 4 * t * (1 - t)
  }

  // Suspender hanger x-positions (between towers, skip over tower legs)
  const hangers: number[] = []
  for (let x = ltX + gap / 2 + legW + 4; x < rtX - gap / 2 - legW - 2; x += 7) {
    hangers.push(x)
  }

  // Back-span cable: from anchorage to tower top (approximate arc)
  const leftBackArc = `M 0,${deckY + 2} C 22,${towerTopY + 6} 44,${towerTopY + 2} ${ltX},${towerTopY}`
  const rightBackArc = `M ${W},${deckY + 2} C ${W - 22},${towerTopY + 6} ${W - 44},${towerTopY + 2} ${rtX},${towerTopY}`
  // Main span cable
  const spanArc = `M ${ltX},${towerTopY} Q ${(ltX + rtX) / 2},${towerTopY + sag} ${rtX},${towerTopY}`

  // Tower cross-brace heights (Art Deco horizontal bands)
  const braceYs = [18, 30, 44, 58]

  const tower = (cx: number) => {
    const lx = cx - gap / 2 - legW  // left leg left edge
    const rx = cx + gap / 2          // right leg left edge
    const capW = gap + legW * 2 + 4
    const capX = lx - 2
    return (
      <g key={cx}>
        {/* Two vertical legs — extend below deck to water */}
        <rect x={lx} y={towerTopY} width={legW} height={deckY - towerTopY + 14} />
        <rect x={rx} y={towerTopY} width={legW} height={deckY - towerTopY + 14} />
        {/* Horizontal cross-braces */}
        {braceYs.map(y => (
          <line key={y} x1={lx} y1={y} x2={rx + legW} y2={y} strokeWidth="1.2" />
        ))}
        {/* Art Deco caps — two stacked rectangles */}
        <rect x={capX} y={towerTopY - 6} width={capW} height={7} />
        <rect x={capX + 2} y={towerTopY - 11} width={capW - 4} height={6} />
        <rect x={capX + 4} y={towerTopY - 15} width={capW - 8} height={5} />
      </g>
    )
  }

  return (
    <svg
      viewBox={`0 0 ${W} 95`}
      fill="none"
      stroke={BRIDGE_ORANGE}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-label="Golden Gate Bridge, San Francisco Bay Area"
    >
      {/* Bay water */}
      <path d={`M0,84 Q60,80 120,82 Q180,80 ${W},84`} strokeWidth="0.8" opacity="0.45" />
      <path d={`M0,90 Q60,86 120,88 Q180,86 ${W},90`} strokeWidth="0.5" opacity="0.25" />

      {/* Road deck */}
      <line x1="0" y1={deckY} x2={W} y2={deckY} strokeWidth="2.5" />
      {/* Under-deck truss hint */}
      <line x1="0" y1={deckY + 4} x2={W} y2={deckY + 4} strokeWidth="0.6" opacity="0.4" />

      {/* Towers */}
      <g strokeWidth="1.5" fill={BRIDGE_ORANGE} fillOpacity="0.06">
        {tower(ltX)}
        {tower(rtX)}
      </g>

      {/* Back-span cables (anchorage to tower) */}
      <path d={leftBackArc}  strokeWidth="2" />
      <path d={rightBackArc} strokeWidth="2" />
      {/* Main span cable */}
      <path d={spanArc} strokeWidth="2" />

      {/* Suspender hangers */}
      {hangers.map(x => (
        <line key={x} x1={x} y1={cableY(x)} x2={x} y2={deckY} strokeWidth="0.8" />
      ))}

      {/* Back-span hangers (sparse, between anchorage and left tower) */}
      {[16, 30, 44, 54].map(x => {
        const t = x / ltX
        const y = (deckY + 2) + ((towerTopY) - (deckY + 2)) * t * t
        return <line key={`bl${x}`} x1={x} y1={y} x2={x} y2={deckY} strokeWidth="0.6" opacity="0.6" />
      })}
      {[W - 16, W - 30, W - 44, W - 54].map(x => {
        const t = (W - x) / (W - rtX)
        const y = (deckY + 2) + ((towerTopY) - (deckY + 2)) * t * t
        return <line key={`br${x}`} x1={x} y1={y} x2={x} y2={deckY} strokeWidth="0.6" opacity="0.6" />
      })}
    </svg>
  )
}
