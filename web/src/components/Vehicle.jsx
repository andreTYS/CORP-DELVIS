// Ilustración vectorial de las unidades (vista lateral) con la librea de Delvis.
const SPECS = {
  bus: { w: 520, h: 150, wheels: [100, 420], windows: 9, roof: 18 },
  minibus: { w: 420, h: 135, wheels: [85, 330], windows: 6, roof: 22 },
  van: { w: 340, h: 120, wheels: [70, 265], windows: 4, roof: 28 },
  pickup: { w: 330, h: 110, wheels: [70, 260], windows: 2, roof: 0 },
}

function Wheel({ cx, cy, spin }) {
  return (
    <g className={spin ? 'wheel spin' : 'wheel'} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r="24" fill="#111827" />
      <circle cx={cx} cy={cy} r="14" fill="#cbd5e1" />
      <circle cx={cx} cy={cy} r="5" fill="#475569" />
      {[0, 60, 120].map((a) => (
        <rect key={a} x={cx - 1.5} y={cy - 13} width="3" height="26" fill="#64748b" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
    </g>
  )
}

export default function Vehicle({ kind = 'bus', spin = true, className = '' }) {
  const s = SPECS[kind]
  const W = s.w
  const top = 10
  const bottom = s.h
  const vb = `0 0 ${W + 20} ${bottom + 40}`

  if (kind === 'pickup') {
    return (
      <svg viewBox={vb} className={className} aria-label="Camioneta 4x4" role="img">
        <ellipse cx={W / 2 + 10} cy={bottom + 30} rx={W / 2} ry="6" fill="rgba(0,0,0,.25)" />
        {/* tolva */}
        <path d={`M10 ${bottom - 55} H150 V${bottom} H10 Z`} fill="#f8fafc" />
        {/* cabina */}
        <path d={`M150 ${bottom - 55} L175 ${top + 25} H260 L300 ${bottom - 55} H${W} V${bottom} H150 Z`} fill="#f8fafc" />
        <path d={`M182 ${top + 33} H220 V${bottom - 58} H166 Z`} fill="#0f2747" />
        <path d={`M228 ${top + 33} H256 L288 ${bottom - 58} H228 Z`} fill="#0f2747" />
        <rect x="10" y={bottom - 30} width={W - 10} height="10" fill="#2f6bff" />
        <rect x="10" y={bottom - 20} width={W - 10} height="5" fill="#22d3ee" />
        <rect x={W - 12} y={bottom - 48} width="12" height="10" rx="2" fill="#fde68a" />
        <rect x="200" y={top + 14} width="30" height="8" rx="3" fill="#2f6bff" className="beacon" />
        <line x1="20" y1={bottom - 55} x2="5" y2={top - 5} stroke="#2f6bff" strokeWidth="3" />
        <rect x="1" y={top - 9} width="9" height="6" fill="#ef4444" className="beacon" />
        {s.wheels.map((x) => <Wheel key={x} cx={x} cy={bottom + 6} spin={spin} />)}
      </svg>
    )
  }

  const winW = (W - 140) / s.windows
  return (
    <svg viewBox={vb} className={className} aria-label={`Unidad ${kind}`} role="img">
      <ellipse cx={W / 2 + 10} cy={bottom + 30} rx={W / 2} ry="6" fill="rgba(0,0,0,.25)" />
      {/* carrocería */}
      <path
        d={`M10 ${top + s.roof} Q10 ${top} 30 ${top} H${W - 40} Q${W - 5} ${top} ${W + 5} ${top + 45} L${W + 10} ${bottom - 10} Q${W + 10} ${bottom} ${W} ${bottom} H20 Q10 ${bottom} 10 ${bottom - 10} Z`}
        fill="#f8fafc"
      />
      {/* parabrisas */}
      <path d={`M${W - 50} ${top + 10} H${W - 30} Q${W - 5} ${top + 15} ${W + 2} ${top + 55} H${W - 50} Z`} fill="#0f2747" />
      {/* ventanas */}
      {Array.from({ length: s.windows }).map((_, i) => (
        <rect key={i} x={30 + i * winW} y={top + 14} width={winW - 6} height={s.h * 0.32} rx="4" fill="#0f2747" />
      ))}
      {/* puerta */}
      <rect x={W - 90} y={top + 14} width="32" height={bottom - top - 22} rx="4" fill="#0f2747" opacity=".9" />
      {/* librea */}
      <path d={`M10 ${bottom - 48} H${W * 0.55} L${W * 0.62} ${bottom - 25} H10 Z`} fill="#2f6bff" />
      <path d={`M${W * 0.57} ${bottom - 48} H${W * 0.62} L${W * 0.69} ${bottom - 25} H${W * 0.64} Z`} fill="#22d3ee" />
      <path d={`M${W * 0.64} ${bottom - 48} H${W * 0.66} L${W * 0.73} ${bottom - 25} H${W * 0.71} Z`} fill="#2f6bff" />
      <text x="40" y={bottom - 30} fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize={s.h * 0.13} fill="#fff" letterSpacing="2">
        DELVIS
      </text>
      {/* luces */}
      <rect x={W + 2} y={bottom - 34} width="8" height="12" rx="2" fill="#fde68a" />
      <rect x="10" y={bottom - 34} width="5" height="12" rx="1" fill="#ef4444" />
      {s.wheels.map((x) => <Wheel key={x} cx={x} cy={bottom + 4} spin={spin} />)}
    </svg>
  )
}

// Fotos reales recortadas (public/img/flota). Se animan con CSS: suspensión, sombra y reflejo.
const PHOTO_ALT = { bus: 'Bus ejecutivo', minibus: 'Minibús', van: 'Van Sprinter', pickup: 'Camioneta 4x4' }
export function VehiclePhoto({ kind = 'van', className = '', idle = true }) {
  return (
    <div className={`vphoto vphoto--${kind} ${idle ? 'is-idle' : ''} ${className}`}>
      <span className="vphoto__shadow" aria-hidden="true" />
      <img src={`img/flota/${kind}.webp`} alt={PHOTO_ALT[kind] || 'Unidad'} draggable="false" />
      <span className="vphoto__shine" aria-hidden="true" style={{ WebkitMaskImage: `url(img/flota/${kind}.webp)`, maskImage: `url(img/flota/${kind}.webp)` }} />
    </div>
  )
}
