import { useState } from 'react'
import Vehicle from './Vehicle.jsx'

// Escenas ilustradas animadas que sirven de respaldo cuando aún no hay foto real.
const SKIES = {
  costa: ['#0b1f4d', '#2563eb', '#a5d8ff'],
  mina: ['#0c4a6e', '#38bdf8', '#e0f2fe'],
  ciudad: ['#020617', '#0f2747', '#1e3a8a'],
  base: ['#0f172a', '#1e3a8a', '#38bdf8'],
}

function Mountains({ variant }) {
  if (variant === 'ciudad') {
    const b = [[0, 60, 120], [70, 40, 180], [120, 70, 90], [200, 50, 220], [260, 80, 140], [350, 45, 200], [400, 70, 110], [480, 60, 250], [550, 90, 160], [650, 55, 210], [710, 80, 130], [800, 60, 240], [870, 70, 170], [950, 60, 200], [1020, 90, 120], [1120, 60, 230], [1190, 80, 150], [1280, 70, 190], [1360, 60, 130], [1430, 80, 210], [1520, 80, 160]]
    return (
      <g>
        {b.map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={560 - h} width={w} height={h} fill={i % 2 ? '#0b1730' : '#0e1d3d'} />
            {Array.from({ length: Math.floor(h / 22) }).map((_, j) => (
              <rect key={j} x={x + 8} y={560 - h + 10 + j * 22} width={w - 16} height="6" fill="#fbbf24" opacity={(i * 7 + j * 3) % 5 === 0 ? 0.85 : 0.12} className={(i + j) % 6 === 0 ? 'twinkle' : ''} />
            ))}
          </g>
        ))}
      </g>
    )
  }
  const far = variant === 'mina' ? '#64748b' : '#1e3a8a'
  const near = variant === 'mina' ? '#475569' : '#0f1f4a'
  return (
    <g>
      <path d="M0 420 L180 250 L320 380 L520 200 L700 360 L900 230 L1100 390 L1300 220 L1600 400 V560 H0Z" fill={far} opacity=".7" />
      {variant === 'mina' && <path d="M520 200 L560 235 L540 240 L500 220Z M1300 220 L1340 255 L1290 250Z" fill="#f8fafc" />}
      <path d="M0 480 L220 360 L420 470 L640 340 L860 470 L1100 350 L1350 470 L1600 380 V560 H0Z" fill={near} />
      {variant === 'mina' && (
        <g opacity=".55">
          <path d="M1000 520 Q1150 420 1350 520Z" fill="#92400e" />
          <path d="M1040 520 Q1150 450 1310 520" stroke="#78350f" strokeWidth="4" fill="none" />
          <path d="M1080 520 Q1150 470 1270 520" stroke="#78350f" strokeWidth="4" fill="none" />
        </g>
      )}
    </g>
  )
}

export function Scene({ variant = 'costa', vehicle = 'bus' }) {
  const [a, b, c] = SKIES[variant] || SKIES.costa
  return (
    <svg className="scene" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset=".65" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <rect width="1600" height="700" fill={`url(#sky-${variant})`} />
      {variant === 'ciudad' ? (
        Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 397) % 1600} cy={(i * 131) % 300} r={i % 3 ? 1.2 : 2} fill="#fff" className="twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }} />)
      ) : (
        <circle cx={variant === 'mina' ? 1250 : 1150} cy={variant === 'mina' ? 140 : 330} r={variant === 'mina' ? 60 : 110} fill={variant === 'mina' ? '#fef9c3' : '#e0f2fe'} opacity=".9" />
      )}
      <g className="clouds">
        <ellipse cx="300" cy="140" rx="120" ry="22" fill="#fff" opacity=".18" />
        <ellipse cx="900" cy="90" rx="160" ry="26" fill="#fff" opacity=".14" />
        <ellipse cx="1400" cy="200" rx="110" ry="18" fill="#fff" opacity=".16" />
      </g>
      <Mountains variant={variant} />
      <rect y="560" width="1600" height="140" fill="#111827" />
      <rect y="556" width="1600" height="6" fill="#374151" />
      <g className="scene__lines">
        {Array.from({ length: 22 }).map((_, i) => (
          <rect key={i} x={i * 160} y="626" width="80" height="6" fill="#e5e7eb" opacity=".8" />
        ))}
      </g>
      <foreignObject x={vehicle === 'pickup' ? 760 : 700} y={vehicle === 'pickup' ? 470 : 438} width={vehicle === 'pickup' ? 300 : 420} height={vehicle === 'pickup' ? 115 : 150}>
        <div className="scene__vehicle bob">
          <Vehicle kind={vehicle} />
        </div>
      </foreignObject>
    </svg>
  )
}

// Muestra la foto real si existe en /public/img; si no, la escena ilustrada.
export function Photo({ src, alt, scene = 'costa', vehicle = 'bus', className = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`photo ${className}`}>
      {failed ? <Scene variant={scene} vehicle={vehicle} /> : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} />}
    </div>
  )
}
