import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Mail, MapPin, Menu, Phone, Play, Quote, Send, ShieldCheck, Users, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { VehiclePhoto } from './components/Vehicle.jsx'
import { Photo } from './components/Scene.jsx'
import { BookingProvider, BookingWizard, useBooking } from './components/Booking.jsx'
import { Magnetic, SplitText } from './components/fx.jsx'
import { BrandIcon, Counter, Icon, Logo, LogoImg, LogoMark, Reveal, SectionTitle, TiltCard } from './components/ui.jsx'
import { MAP_VIEW, MAP_DEPS, MAP_PROVS, MAP_POS } from './mapdata.js'
import { CITIES, COMPLIANCE, PHOTO_CREDITS, CONTACT, FLEET, NAV, SAFETY, SECTORS, SERVICES, SLIDES, SOCIAL, STATS, STEPS, TESTIMONIALS, DESTINATIONS, SERVICE_TYPES } from './data.js'

const YEAR = new Date().getFullYear()
const EASE = [0.22, 1, 0.36, 1]
const tel = CONTACT.phone.replace(/\s/g, '')
const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

/* ---------- Scroll suave ---------- */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 0.9, smoothWheel: true, wheelMultiplier: 1.05 })
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      const w = document.querySelector('.wipe')
      if (!a.hasAttribute('data-wipe') || !w || w.classList.contains('is-in')) return lenis.scrollTo(el, { offset: -90 })
      w.classList.remove('is-out')
      w.classList.add('is-in')
      setTimeout(() => {
        lenis.scrollTo(el, { offset: -90, immediate: true })
        w.classList.add('is-out')
        w.classList.remove('is-in')
        setTimeout(() => w.classList.remove('is-out'), 1000)
      }, 820)
    }
    document.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(id)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])
}

/* ---------- Cursor personalizado ---------- */
function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 })
  const sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [hover, setHover] = useState(false)
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`)
      setHover(!!e.target.closest('a, button, input, textarea, label'))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])
  return <motion.div className={`cursor ${hover ? 'is-hover' : ''}`} style={{ x: sx, y: sy }} aria-hidden="true" />
}

/* ---------- Preloader: logo que se dibuja, contador y salida en persianas ---------- */
const PANELS = 5

function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = animate(0, 100, { duration: 1.8, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)) })
    const t = setTimeout(onDone, 2150)
    return () => {
      c.stop()
      clearTimeout(t)
    }
  }, [onDone])
  return (
    <motion.div className="preloader" exit={{ pointerEvents: 'none' }}>
      <div className="shutter">
        {Array.from({ length: PANELS }).map((_, k) => (
          <motion.i key={k} exit={{ y: '-101%' }} transition={{ duration: 0.85, delay: 0.15 + k * 0.07, ease: [0.76, 0, 0.24, 1] }} />
        ))}
      </div>
      <motion.div className="preloader__inner" exit={{ opacity: 0, y: -60 }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}>
        <motion.div
          className="preloader__logo"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 1.1, ease: EASE }}
        >
          <LogoImg light />
          <motion.span className="preloader__sheen" initial={{ x: '-120%' }} animate={{ x: '220%' }} transition={{ delay: 1.1, duration: 1.1, ease: 'easeInOut' }} />
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.6 }}>
          Transporte de personal minero · Sur del Perú
        </motion.p>
      </motion.div>
      <motion.div className="preloader__foot" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        <span>Cargando experiencia</span>
        <strong>
          {String(n).padStart(3, '0')}
          <em>%</em>
        </strong>
      </motion.div>
      <motion.div className="preloader__bar" style={{ scaleX: n / 100 }} exit={{ opacity: 0 }} />
      <motion.div className="preloader__van" style={{ left: `${n}%` }} exit={{ x: '60vw', opacity: 0, transition: { duration: 0.6, ease: [0.55, 0, 1, 0.45] } }}>
        <VehiclePhoto kind="van" idle={false} />
      </motion.div>
    </motion.div>
  )
}

/* Transición en persianas para los botones importantes (misma salida del preloader) */
function Wipe() {
  return (
    <div className="wipe" aria-hidden="true">
      <div className="shutter">
        {Array.from({ length: PANELS }).map((_, k) => (
          <i key={k} style={{ '--k': k }} />
        ))}
      </div>
      <div className="wipe__logo">
        <LogoMark size={70} />
      </div>
    </div>
  )
}

/* ---------- Header: barra superior + navegación ---------- */
function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', on)
      io.disconnect()
    }
  }, [])
  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__info">
            <a href={`tel:${tel}`}>
              <Phone size={14} /> {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <Mail size={14} /> {CONTACT.email}
            </a>
            <span>
              <Clock size={14} /> {CONTACT.hours}
            </span>
          </div>
          <div className="topbar__social">
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name}>
                <BrandIcon name={s.name} size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="nav">
        <motion.div className="nav__progress" style={{ scaleX: progress }} />
        <div className="container nav__inner">
          <Logo />
          <nav className={`nav__links ${open ? 'is-open' : ''}`}>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            ))}
            <a className="btn btn--primary btn--sm nav__cta" data-wipe href="#cotizar" onClick={() => setOpen(false)}>
              Cotizar servicio <ArrowRight size={16} />
            </a>
          </nav>
          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Menú">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

/* Red de cobertura animada en la portada: desde Moquegua hacia cada punto de alcance */
const NET_HQ = CITIES.find((c) => c.hq)
const netPt = (c) => ({ x: c.x * 14, y: c.y * 7 })
const NET = CITIES.filter((c) => !c.hq).map((c, k) => {
  const a = netPt(NET_HQ)
  const b = netPt(c)
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const bend = (k % 2 ? 1 : -1) * 0.22
  const d = `M${a.x} ${a.y} Q ${mx - dy * bend} ${my + dx * bend} ${b.x} ${b.y}`
  return { ...c, ...b, d, len: Math.hypot(dx, dy) }
})

function HeroRoute() {
  const hq = netPt(NET_HQ)
  return (
    <svg className="hero__route" viewBox="20 10 1180 650" aria-hidden="true">
      <defs>
        <linearGradient id="rg" x1="0" x2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#5b8cff" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      {NET.map((r, k) => (
        <g key={r.name}>
          <path d={r.d} fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
          <motion.path d={r.d} fill="none" stroke={r.mine ? '#22d3ee' : 'url(#rg)'} strokeWidth={r.mine ? 3.5 : 2.5} strokeLinecap="round" filter="url(#glow)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ delay: 0.8 + k * 0.2, duration: 1.2, ease: [0.65, 0, 0.35, 1] }} />
          <circle r="5" fill="#fff" filter="url(#glow)" opacity="0">
            <animateMotion dur={`${2.6 + r.len / 260}s`} begin={`${2.2 + k * 0.35}s`} repeatCount="indefinite" path={r.d} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur={`${2.6 + r.len / 260}s`} begin={`${2.2 + k * 0.35}s`} repeatCount="indefinite" />
          </circle>
          <motion.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 + k * 0.2, duration: 0.5, ease: EASE }} style={{ transformOrigin: `${r.x}px ${r.y}px` }}>
            <circle cx={r.x} cy={r.y} r="15" className="hero__pulse" style={{ animationDelay: `${k * 0.3}s` }} />
            {r.mine ? (
              <rect x={r.x - 7} y={r.y - 7} width="14" height="14" rx="3" transform={`rotate(45 ${r.x} ${r.y})`} fill="#22d3ee" stroke="#fff" strokeWidth="2.5" />
            ) : (
              <circle cx={r.x} cy={r.y} r="6" fill="#fff" stroke="#2f6bff" strokeWidth="3" />
            )}
            <text x={r.x + (r.x < hq.x ? -14 : 14)} y={r.y - 12} textAnchor={r.x < hq.x ? 'end' : 'start'} className={`hero__stop ${r.mine ? 'is-mine' : ''}`}>
              {r.mine ? `Mina ${r.name}` : r.name}
            </text>
          </motion.g>
        </g>
      ))}
      <motion.g initial={{ opacity: 0, scale: 0.3 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.6, ease: EASE }} style={{ transformOrigin: `${hq.x}px ${hq.y}px` }}>
        <circle cx={hq.x} cy={hq.y} r="26" className="hero__pulse" />
        <circle cx={hq.x} cy={hq.y} r="11" fill="#2f6bff" stroke="#fff" strokeWidth="4" />
        <text x={hq.x - 20} y={hq.y + 36} textAnchor="end" className="hero__stop is-hq">Moquegua · Sede</text>
      </motion.g>
    </svg>
  )
}

/* Unidades blancas de la flota que entran con cada diapositiva */
function HeroUnits({ units, k }) {
  return (
    <div className="hero__units" aria-hidden="true">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div key={k} className={`hero__unitrow n${units.length}`} initial={{ x: '40vw', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '-30vw', opacity: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.9, 0.2, 1] }}>
          {units.map((u) => (
            <VehiclePhoto key={u} kind={u} className={`hero__unit hero__unit--${u}`} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/* ---------- Hero slider (Ken Burns + texto por líneas) ---------- */
const DURATION = 7000

function HeroSlider({ ready }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const next = useCallback(() => setI((v) => (v + 1) % SLIDES.length), [])
  const prev = () => setI((v) => (v - 1 + SLIDES.length) % SLIDES.length)
  useEffect(() => {
    if (!ready || paused) return
    const t = setTimeout(next, DURATION)
    return () => clearTimeout(t)
  }, [i, ready, paused, next])

  // parallax con el mouse
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 60, damping: 20 })
  const py = useSpring(useTransform(my, [-1, 1], [-12, 12]), { stiffness: 60, damping: 20 })
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const { scrollY } = useScroll()
  const contentY = useTransform(scrollY, [0, 700], [0, 160])
  const contentO = useTransform(scrollY, [0, 500], [1, 0])

  const s = SLIDES[i]
  return (
    <section className="hero" id="inicio" onMouseMove={onMove} onMouseEnter={() => setPaused(false)}>
      <AnimatePresence initial={false}>
        <motion.div key={i} className="hero__bg" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="hero__media" style={{ x: px, y: py }}>
            <div className="kenburns">
              <Photo src={s.img} alt={s.tag} scene={s.scene} vehicle={s.vehicle} className={s.pos ? `photo--${s.pos}` : ''} eager />
            </div>
          </motion.div>
          <div className="hero__shade" />
          <div className="hero__sweep" aria-hidden="true">
            <span /> <span /> <span />
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__trails" aria-hidden="true">
        {Array.from({ length: 7 }).map((_, k) => <i key={k} />)}
      </div>
      {ready && <HeroRoute />}
      {ready && <HeroUnits units={s.units} k={i} />}
      <motion.div className="container hero__content" style={{ y: contentY, opacity: contentO }}>
        <AnimatePresence mode="wait">
          {ready && (
            <motion.div key={i} className="hero__text" initial="hide" animate="show" exit="out">
              <motion.span className="tag" variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.3 } }, out: { opacity: 0, y: -10 } }}>
                <span className="dot" /> {s.tag}
              </motion.span>
              <h1>
                {s.title.map((line, k) => (
                  <span className="line" key={k}>
                    <motion.span variants={{ hide: { y: '110%' }, show: { y: 0, transition: { delay: 0.45 + k * 0.12, duration: 0.9, ease: EASE } }, out: { y: '-110%', transition: { duration: 0.4 } } }}>{line}</motion.span>
                  </span>
                ))}
              </h1>
              <motion.p variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.8 } }, out: { opacity: 0 } }}>{s.text}</motion.p>
              <motion.div className="hero__ctas" variants={{ hide: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { delay: 0.95 } }, out: { opacity: 0 } }}>
                <Magnetic>
                  <a href="#reservar" data-wipe className="btn btn--primary">
                    Reservar / cotizar <ArrowRight size={18} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href="#destinos" data-wipe className="btn btn--glass">
                    Ver destinos
                  </a>
                </Magnetic>
              </motion.div>
              <ul className="hero__trust">
                {['Flota con GPS 24/7', 'Autorizados por el MTC', 'SOAT y SCTR vigentes'].map((t, k) => (
                  <motion.li key={t} variants={{ hide: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0, transition: { delay: 1.15 + k * 0.12 } }, out: { opacity: 0 } }}>
                    <Check size={14} strokeWidth={3} /> {t}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <a href="#destinos" className="hero__scroll" aria-label="Bajar a destinos">
        <span />
        <em>Scroll</em>
      </a>
      <div className="hero__controls container">
        <div className="hero__count">
          <span className="hero__num">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.strong key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
                0{i + 1}
              </motion.strong>
            </AnimatePresence>
          </span>{' '}
          / 0{SLIDES.length}
        </div>
        <div className="hero__bars">
          {SLIDES.map((sl, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Diapositiva ${k + 1}`} className={k === i ? 'is-active' : k < i ? 'is-done' : ''}>
              <span style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }} />
              <em>{sl.tag}</em>
            </button>
          ))}
        </div>
        <div className="hero__arrows">
          <button onClick={prev} aria-label="Anterior">
            <ArrowLeft size={20} />
          </button>
          <button onClick={next} aria-label="Siguiente">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}

/* ---------- Barra rápida: precarga el asistente de reserva ---------- */
function QuoteBar() {
  const { data, open } = useBooking()
  const [f, setF] = useState({ origen: '', destino: '', fecha: '', pax: '' })
  const [tipo, setTipo] = useState(data.servicio)
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const patch = { servicio: tipo, destino: f.destino }
    if (f.origen) patch.origen = f.origen
    if (f.fecha) patch.fecha = f.fecha
    if (+f.pax > 0) patch.pax = +f.pax
    open(patch, f.fecha && f.pax ? 3 : 2)
  }
  return (
    <div className="container quote-wrap" id="cotizar">
      <Reveal y={60}>
        <form className="quote" onSubmit={submit}>
          <div className="quote__head">
            <h3>Reserva tu traslado</h3>
            <div className="quote__tabs">
              {SERVICE_TYPES.map((t) => (
                <button type="button" key={t.key} className={tipo === t.key ? 'is-active' : ''} onClick={() => setTipo(t.key)}>
                  <Icon name={t.icon} size={15} /> {t.key}
                </button>
              ))}
            </div>
          </div>
          <div className="quote__fields">
            <label>
              <MapPin size={18} />
              <span>Origen</span>
              <input placeholder="Moquegua" value={f.origen} onChange={up('origen')} />
            </label>
            <label>
              <MapPin size={18} />
              <span>Destino</span>
              <input required list="destinos-q" placeholder="¿A dónde vamos?" value={f.destino} onChange={up('destino')} />
              <datalist id="destinos-q">
                {DESTINATIONS.map((x) => (
                  <option key={x.name} value={x.name} />
                ))}
              </datalist>
            </label>
            <label>
              <CalendarDays size={18} />
              <span>Inicio</span>
              <input type="date" value={f.fecha} onChange={up('fecha')} />
            </label>
            <label>
              <Users size={18} />
              <span>Pasajeros</span>
              <input type="number" min="1" placeholder="40" value={f.pax} onChange={up('pax')} />
            </label>
            <button className="btn btn--primary quote__submit" type="submit">
              Reservar <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </Reveal>
    </div>
  )
}

/* ---------- Destinos frecuentes ---------- */
const DEST_FILTERS = [
  { key: 'Todos', test: () => true },
  { key: 'Minería', test: (x) => x.servicio === 'Minero' },
  { key: 'Moquegua', test: (x) => x.km <= 60 && x.servicio !== 'Minero' },
  { key: 'Sur del país', test: (x) => x.km > 60 && x.servicio !== 'Minero' },
]

function DestCard({ x, k, wide, onPick }) {
  return (
    <motion.div
      layout
      className={`dest ${wide ? 'dest--wide' : ''}`}
      initial="hide"
      whileInView="show"
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ layout: { duration: 0.6, ease: EASE } }}
    >
      <motion.button
        type="button"
        onClick={onPick}
        aria-label={`Reservar a ${x.name}`}
        variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: (k % 4) * 0.07, ease: [0.22, 1, 0.36, 1] } } }}
      >
        <motion.div className="dest__img designed" variants={{ hide: { scale: 1.35 }, show: { scale: 1, transition: { duration: 1.6, delay: (k % 4) * 0.08, ease: EASE } } }}>
          <Photo src={x.img} alt={x.name} scene="costa" />
        </motion.div>
        <span className="dest__tag">{x.tag}</span>
        <div className="dest__route" aria-hidden="true">
          <span>Moquegua</span>
          <i><b /></i>
          <span>{x.name.split(' – ')[0].replace('Aeropuerto de ', '').replace('Mina ', '')}</span>
        </div>
        <div className="dest__info">
          <small>{x.region}</small>
          <strong>{x.name}</strong>
          <div className="dest__meta">
            <span>≈ <Counter value={x.km} /> km</span>
            <span>≈ {x.time}</span>
          </div>
        </div>
        <span className="dest__go">
          Reservar <ArrowRight size={16} />
        </span>
      </motion.button>
    </motion.div>
  )
}

function Destinations() {
  const { open } = useBooking()
  const [f, setF] = useState('Todos')
  const list = DESTINATIONS.filter(DEST_FILTERS.find((d) => d.key === f).test)
  return (
    <section className="section destinations bg bg--topo" id="destinos">
      <div className="container">
        <div className="head-row">
          <SectionTitle kicker="Minas y rutas" title="Llevamos a tu personal a mina, todos los días" />
          <Reveal delay={0.2}>
            <p className="head-row__text">Cuajone, Quellaveco y Toquepala son nuestras rutas principales. Elige un destino y arma tu reserva en segundos.</p>
          </Reveal>
        </div>
        <Reveal className="dest-filters" delay={0.1}>
          {DEST_FILTERS.map((d) => (
            <button key={d.key} type="button" className={f === d.key ? 'is-active' : ''} onClick={() => setF(d.key)}>
              <span>{d.key}</span>
              <small>{DESTINATIONS.filter(d.test).length}</small>
            </button>
          ))}
        </Reveal>
        <motion.div layout className="dest-grid">
          <AnimatePresence mode="popLayout">
            {list.map((x, k) => (
              <DestCard key={x.name} x={x} k={k} wide={f === 'Todos' && (k === 0 || k === 4)} onPick={() => open({ destino: x.name, servicio: x.servicio }, 1)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Reserva ---------- */
function Reserve() {
  return (
    <section className="section reserve" id="reservar">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="reserve__bg" aria-hidden="true" />
      <div className="container">
        <SectionTitle light center kicker="Reserva en línea" title="Arma tu reserva y recibe tu cotización" text="Cuatro pasos y te la enviamos por WhatsApp o correo. Sin compromiso." />
        <Reveal y={60}>
          <BookingWizard />
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Sectores / clientes ---------- */
function Clients() {
  const row = [...SECTORS, ...SECTORS]
  return (
    <section className="clients bg bg--band">
      <div className="container clients__inner">
        <h3>
          Sectores que
          <br />
          <span>confían en nosotros</span>
        </h3>
        <div className="marquee">
          <div className="marquee__track">
            {row.map((s, k) => (
              <span key={k} className="client-logo">
                <ShieldCheck size={22} /> {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Nosotros ---------- */
function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const dotsY = useTransform(scrollYProgress, [0, 1], [-40, 60])
  return (
    <section className="section about bg bg--routes" id="nosotros" ref={ref}>
      <div className="container about__inner">
        <div className="about__visual">
          <motion.div className="deco-dots" style={{ y: dotsY }} />
          <div className="deco-lines" />
          <motion.div style={{ y: imgY }}>
            <motion.div className="about__img" initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              <Photo src="img/hero-bus.webp" alt="Bus Irizar i6S de Corporación Delvis en carretera" className="photo--front" scene="costa" vehicle="bus" />
            </motion.div>
          </motion.div>
          <a className="play" href={waLink('Hola, quiero conocer más sobre Corporación Delvis.')} target="_blank" rel="noopener noreferrer" aria-label="Conócenos">
            <Play size={26} fill="currentColor" />
          </a>
          <motion.div className="about__badge" initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.6 }}>
            <strong>
              <Counter value={8} />
            </strong>
            <span>años en movimiento</span>
          </motion.div>
        </div>
        <div className="about__copy">
          <Reveal>
            <span className="chip-title">Nosotros</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2>
              8 años <em>moviendo</em> a las <em>empresas</em> del sur del Perú
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead">
              <strong>Corporación Delvis</strong> es tu aliado en el transporte de personal. Planificamos rutas, asignamos la flota adecuada y supervisamos cada viaje para que tu equipo llegue <strong>seguro y a tiempo</strong>, cumpliendo la normativa vigente del <strong>MTC</strong>.
            </p>
          </Reveal>
          <div className="about__feats">
            <Reveal delay={0.24} className="feat">
              <span>
                <Icon name="satellite" size={28} />
              </span>
              <p>
                <strong>100% de la flota</strong> con GPS y monitoreo 24/7
              </p>
            </Reveal>
            <Reveal delay={0.32} className="feat">
              <span>
                <Icon name="shield" size={28} />
              </span>
              <p>
                <strong>Conductores certificados</strong> y capacitación continua
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.4}>
            <a href="#contacto" data-wipe className="btn btn--dark">
              Conversemos <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Cifras ---------- */
function Stats() {
  return (
    <section className="stats-band">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="stats-band__road" aria-hidden="true">
        <div className="road__lines" />
      </div>
      <div className="container stats">
        {STATS.map((s, k) => (
          <Reveal key={s.label} delay={k * 0.1} className="stat">
            <span className="stat__icon"><Icon name={s.icon} size={26} weight="light" /></span>
            <strong>
              <Counter value={s.value} suffix={s.suffix} />
            </strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Servicios: scroll horizontal fijado ---------- */
const CARD_W = 360
const CARD_GAP = 28.8

// Cada tarjeta reacciona a su posición en pantalla: giro 3D, escala y parallax de la foto.
function ServiceCard({ s, k, x, vw, pad, flat }) {
  const d = useTransform(x, (v) => (flat ? 0 : (pad + k * (CARD_W + CARD_GAP) + CARD_W / 2 + v - vw / 2) / vw))
  const rotateY = useTransform(d, [-0.8, 0, 0.8], [14, 0, -14])
  const scale = useTransform(d, [-0.9, 0, 0.9], [0.9, 1, 0.9])
  const imgX = useTransform(d, [-1, 1], [-50, 50])
  return (
    <motion.div
      className="service-wrap"
      style={{ rotateY, scale }}
      initial={{ opacity: 0, y: 90 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: Math.min(k, 3) * 0.1, ease: EASE }}
    >
      <TiltCard className="service">
        <div className="service__img designed">
          <motion.div className="service__parallax" style={{ x: imgX }}>
            <Photo src={s.img} alt={s.title} scene={s.scene} vehicle={s.vehicle} />
          </motion.div>
          <span className="service__num">0{k + 1}</span>
        </div>
        <div className="service__body">
          <div className="service__icon">
            <Icon name={s.icon} size={28} />
          </div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <a href="#reservar" className="service__link">
            Reservar <ArrowRight size={16} />
          </a>
        </div>
      </TiltCard>
    </motion.div>
  )
}

function Services() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const [vw, setVw] = useState(typeof window === 'undefined' ? 1440 : window.innerWidth)
  const [pad, setPad] = useState(0)
  useEffect(() => {
    const m = () => {
      if (!track.current) return
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64))
      setVw(window.innerWidth)
      setPad(parseFloat(getComputedStyle(track.current).paddingLeft) || 0)
    }
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  const flat = vw <= 980
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 90, damping: 25 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const wordX = useTransform(scrollYProgress, [0, 1], ['10%', '-40%'])
  const [cur, setCur] = useState(1)
  useEffect(() => scrollYProgress.on('change', (v) => setCur(Math.min(SERVICES.length, Math.max(1, Math.round(v * (SERVICES.length - 1)) + 1)))), [scrollYProgress])
  return (
    <section className="hscroll" id="servicios" ref={ref} style={{ height: flat ? 'auto' : `calc(100vh + ${dist}px)` }}>
      <div className="hscroll__sticky">
        <motion.div className="hscroll__word" style={{ x: wordX }} aria-hidden="true">
          SERVICIOS
        </motion.div>
        <div className="container hscroll__head">
          <SectionTitle kicker="Nuestros servicios" title="Especialistas en transporte para minería" />
          <div className="hscroll__meta">
            <span className="hscroll__count">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.strong key={cur} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.4, ease: EASE }}>
                  0{cur}
                </motion.strong>
              </AnimatePresence>
              <em>/ 0{SERVICES.length}</em>
            </span>
            <div className="hscroll__progress">
              <motion.span style={{ width: bar }} />
            </div>
          </div>
        </div>
        <motion.div className="hscroll__track" ref={track} style={{ x: flat ? 0 : x }}>
          {SERVICES.map((s, k) => (
            <ServiceCard key={s.title} s={s} k={k} x={x} vw={vw} pad={pad} flat={flat} />
          ))}
          <div className="service service--cta">
            <h3>¿Necesitas algo distinto?</h3>
            <p>Diseñamos una solución a la medida de tu operación.</p>
            <a href="#reservar" data-wipe className="btn btn--primary">
              Cuéntanos <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Flota ---------- */
const FLEET_AUTO = 6500

function Fleet() {
  const [idx, setIdx] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const [moving, setMoving] = useState(false)
  const sel = FLEET[idx]
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const pick = (k, manual = true) => {
    if (manual) setAuto(false)
    if (k === idx) return
    setIdx(k)
    setMoving(true)
  }
  useEffect(() => {
    if (!moving) return
    const t = setTimeout(() => setMoving(false), 1300)
    return () => clearTimeout(t)
  }, [moving, idx])
  useEffect(() => {
    if (!auto || hover || !inView) return
    const t = setTimeout(() => pick((idx + 1) % FLEET.length, false), FLEET_AUTO)
    return () => clearTimeout(t)
  })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const wordX = useTransform(scrollYProgress, [0, 1], ['20%', '-25%'])
  return (
    <section className="section section--dark" id="flota" ref={ref}>
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <motion.div className="big-word" style={{ x: wordX }} aria-hidden="true">FLOTA</motion.div>
      <div className="container">
        <SectionTitle light kicker="Nuestra flota" title="Nuestras unidades" text="Buses, minibuses, vans y camionetas 4x4 blancas, con GPS, revisión técnica vigente y equipamiento para ingresar a mina. Las camionetas también se alquilan." />
        <div className="fleet" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          <div className="fleet__tabs" role="tablist">
            {FLEET.map((v, k) => (
              <motion.button
                key={v.key}
                role="tab"
                aria-selected={idx === k}
                className={idx === k ? 'is-active' : ''}
                onClick={() => pick(k)}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + k * 0.1, duration: 0.6, ease: EASE }}
              >
                <Icon name={{ bus: 'bus', minibus: 'minibus', van: 'car', pickup: 'pickup' }[v.kind] || 'bus'} size={26} weight="light" className="fleet__ic" />
                <span>{v.name}</span>
                <small>{v.seats} asientos</small>
                {idx === k && auto && <i className="fleet__timer" style={{ animationDuration: `${FLEET_AUTO}ms`, animationPlayState: hover || !inView ? 'paused' : 'running' }} />}
              </motion.button>
            ))}
          </div>
          <div className={`fleet__stage ${moving ? 'is-moving' : ''}`}>
            <div className="fleet__glow" />
            <div className="fleet__speed" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, k) => <i key={k} />)}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={sel.key}
                className="fleet__vehicle"
                initial={{ x: '-130%', skewX: 8 }}
                animate={{ x: ['-130%', '6%', '0%'], skewX: [8, -3, 0], transition: { duration: 1.2, times: [0, 0.7, 1], ease: 'easeOut' } }}
                exit={{ x: '140%', skewX: -8, transition: { duration: 0.55, ease: [0.55, 0, 1, 0.45] } }}
              >
                <VehiclePhoto kind={sel.kind} idle={!moving} />
                <span className="fleet__beam" />
              </motion.div>
            </AnimatePresence>
            <div className="road road--small">
              <div className="road__lines" />
            </div>
            <div className="fleet__badge">
              <span className="live" /> GPS activo
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel.key} className="fleet__info" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="fleet__seats">
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="46" className="fleet__ring-bg" />
                  <motion.circle cx="50" cy="50" r="46" className="fleet__ring" initial={{ pathLength: 0 }} animate={{ pathLength: sel.seats / 50 }} transition={{ duration: 1.2, ease: EASE }} />
                </svg>
                <strong>
                  <Counter value={sel.seats} />
                </strong>
                <span>pasajeros</span>
              </div>
              <div>
                <h3>{sel.name}</h3>
                <p>{sel.use}</p>
                <div className="fleet__specs">
                  {Object.entries(sel.specs).map(([label, val], k) => (
                    <div key={label} className="spec">
                      <span>{label}</span>
                      <i>
                        <motion.b initial={{ width: 0 }} animate={{ width: `${val}%` }} transition={{ delay: 0.2 + k * 0.12, duration: 1, ease: EASE }} />
                      </i>
                    </div>
                  ))}
                </div>
                <ul>
                  {sel.features.map((f, k) => (
                    <motion.li key={f} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + k * 0.07 }}>
                      <Check size={16} /> {f}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------- Seguridad ---------- */
const MP = (n) => ({ x: (MAP_POS[n][0] / 100) * MAP_VIEW[0], y: (MAP_POS[n][1] / 100) * MAP_VIEW[1] })
const MON_POINTS = ['Moquegua', 'Cuajone', 'Quellaveco', 'Toquepala'].map((n) => ({ n, ...MP(n) }))
const monPath = (a, b, bend = 25) => {
  const A = MP(a), B = MP(b)
  return `M${A.x.toFixed(0)} ${A.y.toFixed(0)} Q ${((A.x + B.x) / 2).toFixed(0)} ${((A.y + B.y) / 2 - bend).toFixed(0)} ${B.x.toFixed(0)} ${B.y.toFixed(0)}`
}
const MON_ROUTES = [
  { id: 'a', d: monPath('Moquegua', 'Cuajone'), color: '#22d3ee', dur: '7s' },
  { id: 'b', d: monPath('Moquegua', 'Quellaveco', 15), color: '#22c55e', dur: '9s' },
  { id: 'c', d: monPath('Moquegua', 'Toquepala', -20), color: '#5b8cff', dur: '11s' },
]
const MON_UNITS = [
  { id: 'Bus 07', route: 'Moquegua → Cuajone', status: 'En ruta · 58 km/h', color: '#22d3ee' },
  { id: 'Van 12', route: 'Moquegua → Quellaveco', status: 'En ruta · 46 km/h', color: '#22c55e' },
  { id: 'Camioneta 03', route: 'Moquegua → Toquepala', status: 'Llega en 12 min', color: '#5b8cff' },
]
function Safety() {
  return (
    <section className="section bg bg--grid" id="seguridad">
      <div className="container safety">
        <div>
          <SectionTitle kicker="Seguridad primero" title="Cada viaje, monitoreado de principio a fin" text="Nuestra central de monitoreo trabaja las 24 horas para que tu personal llegue seguro y a tiempo." />
          <div className="safety__list">
            {SAFETY.map((s, k) => (
              <Reveal key={s.title} delay={k * 0.07} className="safety__item">
                <div className="safety__icon">
                  <Icon name={s.icon} size={22} />
                </div>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal x={60} y={0} className="monitor">
          <div className="monitor__bar">
            <b className="monitor__live">
              <i /> EN VIVO
            </b>
            <strong>Central de monitoreo</strong>
            <em>Moquegua · 24/7</em>
          </div>
          <div className="monitor__body">
            <svg viewBox="480 215 200 190" className="monitor__map" aria-hidden="true">
              <defs>
                <pattern id="mg" width="25" height="25" patternUnits="userSpaceOnUse">
                  <path d="M25 0H0V25" fill="none" stroke="rgba(255,255,255,.05)" />
                </pattern>
              </defs>
              <rect x="480" y="215" width="200" height="190" fill="url(#mg)" />
              <path d={MAP_DEPS.MOQUEGUA} className="map__mq" fill="rgba(47,107,255,.16)" />
              {Object.values(MAP_PROVS).map((d, k) => (
                <path key={k} d={d} className="map__prov" />
              ))}
              {MON_ROUTES.map((r, k) => (
                <g key={r.id}>
                  <motion.path d={r.d} fill="none" stroke={r.color} strokeWidth="2" strokeLinecap="round" strokeDasharray="1 5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.3 + k * 0.2 }} />
                  <circle r="4" fill={r.color}>
                    <animateMotion dur={r.dur} repeatCount="indefinite" path={r.d} />
                  </circle>
                  <circle r="8" fill="none" stroke={r.color} strokeOpacity=".5">
                    <animateMotion dur={r.dur} repeatCount="indefinite" path={r.d} />
                  </circle>
                </g>
              ))}
              {MON_POINTS.map((p) => (
                <g key={p.n}>
                  <circle cx={p.x} cy={p.y} r="3.5" fill="#fff" />
                  <text x={p.n === "Moquegua" ? p.x - 7 : p.x + 7} textAnchor={p.n === "Moquegua" ? "end" : "start"} y={p.y + (p.n === "Quellaveco" ? 8 : p.n === "Toquepala" ? 10 : p.n === "Moquegua" ? 14 : -4)} className="monitor__tag">{p.n}</text>
                </g>
              ))}
            </svg>
            <ul className="monitor__units">
              {MON_UNITS.map((u) => (
                <li key={u.id}>
                  <span className="monitor__dot" style={{ background: u.color }} />
                  <div>
                    <b>{u.id}</b>
                    <small>{u.route}</small>
                  </div>
                  <em style={{ color: u.color }}>{u.status}</em>
                </li>
              ))}
            </ul>
          </div>
          <div className="monitor__stats">
            <div>
              <small>Unidades activas</small>
              <strong>24</strong>
            </div>
            <div>
              <small>Puntualidad</small>
              <strong>98%</strong>
            </div>
            <div>
              <small>Incidentes hoy</small>
              <strong className="ok">0</strong>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Proceso (línea que se dibuja con el scroll) ---------- */
function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const w = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  const busLeft = useTransform(w, (v) => `${v * 100}%`)
  return (
    <section className="section section--soft bg bg--routes" id="proceso" ref={ref}>
      <div className="container">
        <SectionTitle center kicker="Cómo trabajamos" title="De la solicitud a la ruta en marcha" />
        <div className="steps">
          <div className="steps__track">
            <motion.div className="steps__line" style={{ scaleX: w }} />
            <motion.div className="steps__bus" style={{ left: busLeft }}>
              <VehiclePhoto kind="van" />
            </motion.div>
          </div>
          {STEPS.map((s, k) => (
            <Reveal key={s.n} delay={0.15 + k * 0.15} className="step">
              <span className="step__n">{s.n}</span>
              
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Testimonios ---------- */
function Testimonials() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (d) => {
    setDir(d)
    setI((v) => (v + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  }
  useEffect(() => {
    const t = setTimeout(() => go(1), 6000)
    return () => clearTimeout(t)
  }, [i])
  const t = TESTIMONIALS[i]
  return (
    <section className="section testimonials bg bg--topo bg--flip">
      <div className="container testimonials__inner">
        <div>
          <SectionTitle kicker="Testimonios" title="Lo que dicen las empresas que movemos" />
          <Reveal className="testimonials__nav">
            <button onClick={() => go(-1)} aria-label="Anterior">
              <ArrowLeft size={20} />
            </button>
            <button onClick={() => go(1)} aria-label="Siguiente">
              <ArrowRight size={20} />
            </button>
            <span>
              0{i + 1} / 0{TESTIMONIALS.length}
            </span>
          </Reveal>
        </div>
        <div className="testimonial-stage">
          <div className="testimonial-back" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure key={i} className="testimonial" custom={dir} initial={{ opacity: 0, x: dir * 80, rotate: dir * 3 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -dir * 80, rotate: -dir * 3 }} transition={{ duration: 0.55, ease: EASE }}>
              <Quote className="testimonial__q" size={44} />
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className="avatar">{t.company.split(' ').pop()[0]}</span>
                <span>
                  <strong>{t.role}</strong>
                  <small>{t.company}</small>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------- Cobertura ---------- */
const MAP_PINS = Object.entries(MAP_POS).map(([name, [px, py]]) => {
  const base = CITIES.find((c) => c.name === name) || {}
  return { name, px, py, hq: base.hq, mine: base.mine, x: (px / 100) * MAP_VIEW[0], y: (py / 100) * MAP_VIEW[1] }
})
const PIN_SIDE = { Moquegua: 'pin-l', Cuajone: 'pin-t', Toquepala: 'pin-b' }
const MAP_HQ = MAP_PINS.find((c) => c.hq)
const MAP_LINKS = MAP_PINS.filter((c) => !c.hq).map((c) => ({ ...c, hq: MAP_HQ }))
function Coverage() {
  return (
    <section className="section bg bg--grid bg--left" id="cobertura">
      <div className="container coverage">
        <div>
          <SectionTitle kicker="Cobertura" title="Cobertura en las principales minas del sur" text="Llegamos a Cuajone, Quellaveco y Toquepala, a la fundición y el puerto de Ilo, a Tacna y Arequipa, y realizamos traslados a Cusco y Lima cuando tu operación lo requiere." />
          <Reveal className="chips">
            {CITIES.map((c) => (
              <span key={c.name} className="chip">
                <MapPin size={14} /> {c.name}
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal x={60} y={0} className="map">
          <svg viewBox={`0 0 ${MAP_VIEW[0]} ${MAP_VIEW[1]}`} preserveAspectRatio="xMidYMid slice" className="map__svg" aria-hidden="true">
            <defs>
              <linearGradient id="mq" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2f6bff" stopOpacity=".42" />
                <stop offset="1" stopColor="#22d3ee" stopOpacity=".22" />
              </linearGradient>
            </defs>
            {['PUNO', 'AREQUIPA', 'TACNA'].map((d) => (
              <path key={d} d={MAP_DEPS[d]} className="map__dep" />
            ))}
            <path d={MAP_DEPS.MOQUEGUA} fill="url(#mq)" className="map__mq" />
            {Object.values(MAP_PROVS).map((d, k) => (
              <path key={k} d={d} className="map__prov" />
            ))}
            {MAP_LINKS.map((c, k) => (
              <motion.path key={c.name} d={`M${c.hq.x} ${c.hq.y} Q ${(c.hq.x + c.x) / 2} ${(c.hq.y + c.y) / 2 - 40} ${c.x} ${c.y}`} fill="none" stroke={c.mine ? '#22d3ee' : '#5b8cff'} strokeWidth={c.mine ? 3 : 2} strokeDasharray="8 8" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.1, duration: 1 }} />
            ))}
          </svg>
          <span className="map__label map__label--dep">MOQUEGUA</span>
          <span className="map__label map__label--sea">Océano Pacífico</span>
          <span className="map__off" style={{ left: '3%', top: '16%' }}>← Lima</span>
          <span className="map__off" style={{ left: '56%', top: '3%' }}>Cusco ↑</span>
          {MAP_PINS.map((c, k) => (
            <motion.div key={c.name} className={`map__pin ${c.hq ? 'is-hq' : ''} ${c.mine ? 'is-mine' : ''} ${PIN_SIDE[c.name] || ''}`} style={{ left: `${c.px}%`, top: `${c.py}%` }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + k * 0.1, type: 'spring' }}>
              <span />
              <em>{c.hq ? 'Moquegua · Sede' : c.name}</em>
            </motion.div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- CTA ---------- */
function CTA() {
  return (
    <section className="cta">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="cta__bus" aria-hidden="true">
        <VehiclePhoto kind="van" idle={false} />
      </div>
      <div className="container cta__inner">
        <Reveal>
          <SplitText text="¿Buscas el mejor transporte para tu personal?" />
          <p>Te enviamos una propuesta a medida en menos de 24 horas.</p>
        </Reveal>
        <Reveal delay={0.15} className="cta__btns">
          <a className="btn btn--light" href={waLink('Hola, quiero una cotización de transporte de personal.')} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp size={20} /> Escríbenos por WhatsApp
          </a>
          <a className="btn btn--outline-light" href={`tel:${tel}`}>
            <Phone size={18} /> {CONTACT.phone}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Contacto ---------- */
function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    const body = `Empresa: ${d.empresa}\nNombre: ${d.nombre}\nTeléfono: ${d.telefono}\nCorreo: ${d.correo}\n\n${d.mensaje}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Solicitud de cotización - ' + d.empresa)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section className="section bg bg--topo" id="contacto">
      <div className="container contact">
        <div>
          <SectionTitle kicker="Contacto" title="Conversemos sobre tu operación" text="Déjanos tus datos y un asesor comercial se comunicará contigo." />
          <Reveal className="contact__info">
            <a href={`tel:${tel}`}>
              <span>
                <Icon name="phone" size={22} />
              </span>
              <div>
                <small>Llámanos</small>
                {CONTACT.phone}
              </div>
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <span>
                <Icon name="email" size={22} />
              </span>
              <div>
                <small>Escríbenos</small>
                {CONTACT.email}
              </div>
            </a>
            <div>
              <span>
                <Icon name="pin" size={22} />
              </span>
              <div>
                <small>Oficina</small>
                {CONTACT.address}
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal x={40} y={0}>
          <form className="form" onSubmit={submit}>
            <div className="form__row">
              <Field name="nombre" label="Nombre y apellido" />
              <Field name="empresa" label="Empresa" />
            </div>
            <div className="form__row">
              <Field name="telefono" label="Teléfono" />
              <Field name="correo" type="email" label="Correo corporativo" />
            </div>
            <Field name="mensaje" label="Cuéntanos: colaboradores, horarios, sedes…" textarea />
            <button className="btn btn--primary" type="submit">
              {sent ? 'Abriendo tu correo…' : 'Enviar solicitud'} <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Field({ name, label, type = 'text', textarea }) {
  const El = textarea ? 'textarea' : 'input'
  return (
    <label className="field">
      <El name={name} type={textarea ? undefined : type} required={!textarea} placeholder=" " rows={textarea ? 4 : undefined} />
      <span>{label}</span>
    </label>
  )
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wave" aria-hidden="true" />
      <div className="container footer__inner">
        <div>
          <Logo light />
          <p>Transporte de personal minero, alquiler de camionetas 4x4 y movilidad corporativa en el sur del Perú.</p>
          <div className="footer__social">
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name}>
                <BrandIcon name={s.name} size={17} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h5>Empresa</h5>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
        <div>
          <h5>Atención al cliente</h5>
          <a href={`tel:${tel}`}>
            <Phone size={15} /> {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}`}>
            <Mail size={15} /> {CONTACT.email}
          </a>
          <span>
            <MapPin size={15} /> {CONTACT.address}
          </span>
        </div>
        <div>
          <h5>Cumplimos con</h5>
          <div className="footer__badges">
            {COMPLIANCE.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
          <a className="book" href="#contacto">
            📖 Libro de reclamaciones
          </a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} Corporación Delvis S.A.C. Todos los derechos reservados.</span>
        <span>Políticas de privacidad · Términos y condiciones</span>
      </div>
      <details className="container credits">
        <summary>Créditos de fotografías</summary>
        <ul>
          {PHOTO_CREDITS.map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer">
                {c.title}
              </a>{' '}
              — {c.author} · {c.license}
            </li>
          ))}
        </ul>
      </details>
    </footer>
  )
}

/* ---------- Asistente flotante ---------- */
function ChatBubble() {
  const [show, setShow] = useState(true)
  return (
    <div className="chat">
      <AnimatePresence>
        {show && (
          <motion.div className="chat__bubble" initial={{ opacity: 0, x: 20, scale: 0.8 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: 3, type: 'spring' }}>
            <button onClick={() => setShow(false)} aria-label="Cerrar">
              <X size={12} />
            </button>
            <a href={waLink('Hola, tengo una consulta.')} target="_blank" rel="noopener noreferrer">
              ¿Tienes una consulta?
              <small>Respondemos al instante</small>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a className="chat__btn" href={waLink('Hola Corporación Delvis, necesito información.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.4, type: 'spring' }} whileHover={{ scale: 1.08 }}>
        <FaWhatsapp size={30} />
      </motion.a>
    </div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  useSmoothScroll()
  return (
    <BookingProvider>
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <Cursor />
      <Wipe />
      <Header />
      <main>
        <HeroSlider ready={!loading} />
        <QuoteBar />
        <Clients />
        <Services />
        <Fleet />
        <Destinations />
        <About />
        <Stats />
        <Reserve />
        <Safety />
        <Process />
        <Testimonials />
        <Coverage />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <ChatBubble />
    </BookingProvider>
  )
}
