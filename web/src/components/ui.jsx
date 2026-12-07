import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { SplitText } from './fx.jsx'
// Íconos 3D (Microsoft Fluent Emoji, licencia MIT) en public/icons/*.webp
const ALIAS = {
  Building2: 'office', Mountain: 'mountain', Factory: 'factory', Plane: 'airplane', PartyPopper: 'party', Route: 'motorway',
  Satellite: 'satellite', Gauge: 'stopwatch', BadgeCheck: 'medal', Wrench: 'wrench', ShieldCheck: 'shield', Moon: 'moon',
}

export const Icon = ({ name, size = 32, className = '' }) => {
  const file = ALIAS[name] || name
  return <img className={`i3d ${className}`} src={`icons/${file}.webp`} width={size} height={size} alt="" aria-hidden="true" loading="lazy" draggable="false" />
}

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Corporación Delvis, inicio">
      <svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#2f6bff" />
        <path d="M16 14h16c11 0 18 7 18 18s-7 18-18 18H16z" fill="#0a1a33" />
        <path d="M25 23h7c5 0 9 4 9 9s-4 9-9 9h-7z" fill="#2f6bff" />
      </svg>
      <span>
        <small>Corporación</small>
        <strong>DELVIS</strong>
      </span>
    </a>
  )
}

export function Reveal({ children, delay = 0, y = 40, x = 0, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  )
}

export function SectionTitle({ kicker, title, text, light = false, center = false }) {
  return (
    <div className={`section-title ${light ? 'is-light' : ''} ${center ? 'is-center' : ''}`}>
      <Reveal>
        <span className="kicker">{kicker}</span>
      </Reveal>
      <SplitText text={title} delay={0.1} />
      {text && (
        <Reveal delay={0.16}>
          <p>{text}</p>
        </Reveal>
      )}
    </div>
  )
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 2, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

// Tarjeta con inclinación 3D siguiendo al cursor
export function TiltCard({ children, className = '' }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
    e.currentTarget.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    e.currentTarget.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  const reset = () => {
    mx.set(0.5)
    my.set(0.5)
  }
  return (
    <motion.div className={`tilt ${className}`} style={{ rotateX: rx, rotateY: ry }} onMouseMove={onMove} onMouseLeave={reset}>
      {children}
    </motion.div>
  )
}
