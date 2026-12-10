import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaWhatsapp, FaYoutube } from 'react-icons/fa6'
import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { SplitText } from './fx.jsx'
import {
  Buildings, Mountains, Factory, AirplaneTilt, CalendarCheck, Path, GpsFix, Gauge, SealCheck, Wrench, ShieldCheck, Moon, Phone, EnvelopeSimple, MapPin, Medal, Bus, UsersThree, Clock, ClipboardText, MapTrifold, ChartLineUp, Van, Jeep, CalendarBlank, ChatCircleDots, DeviceMobile, Circle,
} from '@phosphor-icons/react'

// Íconos de línea (Phosphor Icons, MIT): minimalistas y coherentes en todo el sitio.
const ICONS = {
  Building2: Buildings, Mountain: Mountains, Factory, Plane: AirplaneTilt, PartyPopper: CalendarCheck, Route: Path, Truck: Jeep,
  Satellite: GpsFix, Gauge, BadgeCheck: SealCheck, Wrench, ShieldCheck, Moon,
  satellite: GpsFix, shield: ShieldCheck, phone: Phone, email: EnvelopeSimple, pin: MapPin, alarm: Clock, medal: Medal,
  bus: Bus, minibus: Bus, car: Van, van: Van, pickup: Jeep, worker: UsersThree, clipboard: ClipboardText, map: MapTrifold,
  chart: ChartLineUp, calendar: CalendarBlank, chat: ChatCircleDots, mobile: DeviceMobile,
}

export const Icon = ({ name, size = 24, weight = 'duotone', className = '' }) => {
  const C = ICONS[name] || Circle
  return <C size={size} weight={weight} className={`ico ${className}`} aria-hidden="true" />
}

const BRANDS = { Facebook: FaFacebookF, Instagram: FaInstagram, TikTok: FaTiktok, LinkedIn: FaLinkedinIn, WhatsApp: FaWhatsapp, YouTube: FaYoutube }
export const BrandIcon = ({ name, size = 16 }) => {
  const C = BRANDS[name]
  return C ? <C size={size} aria-hidden="true" /> : null
}

// Logo oficial de Corporación Delvis (archivos en public/brand).
export function LogoMark({ size = 40, light = true }) {
  return (
    <img
      src={`brand/delvis-icono${light ? '-blanco' : ''}.webp`}
      alt=""
      aria-hidden="true"
      className="logo__mark"
      style={{ height: size, width: 'auto' }}
      draggable="false"
    />
  )
}

export function LogoImg({ light = false, className = '' }) {
  return (
    <img
      src={`brand/delvis-logo${light ? '-blanco' : ''}.webp`}
      alt="Corporación Delvis · Transporte y Logística Corporativa"
      className={`logo__img ${className}`}
      draggable="false"
    />
  )
}

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Corporación Delvis, inicio">
      <LogoImg light={light} />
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
