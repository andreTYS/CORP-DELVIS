import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Mail, MapPin, Menu, MessageCircle, Phone, Play, Quote, Send, ShieldCheck, Users, X } from 'lucide-react'
import Vehicle from './components/Vehicle.jsx'
import { Photo } from './components/Scene.jsx'
import { BookingProvider, BookingWizard, useBooking } from './components/Booking.jsx'
import { Magnetic, SplitText } from './components/fx.jsx'
import { Counter, Icon, Logo, Reveal, SectionTitle, TiltCard } from './components/ui.jsx'
import { CITIES, COMPLIANCE, PHOTO_CREDITS, CONTACT, FLEET, NAV, SAFETY, SECTORS, SERVICES, SLIDES, SOCIAL, STATS, STEPS, TESTIMONIALS, DESTINATIONS, SERVICE_TYPES } from './data.js'

const YEAR = new Date().getFullYear()
const EASE = [0.22, 1, 0.36, 1]
const tel = CONTACT.phone.replace(/\s/g, '')
const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

/* ---------- Scroll suave ---------- */
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true })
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
      lenis.scrollTo(el, { offset: -90 })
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

/* ---------- Preloader ---------- */
function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1900)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div className="preloader__logo" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }}>
        <Logo light />
      </motion.div>
      <div className="preloader__road">
        <motion.div className="preloader__bus" initial={{ x: '-20%' }} animate={{ x: '520%' }} transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1] }}>
          <Vehicle kind="van" />
        </motion.div>
      </div>
    </motion.div>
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
                {s.name[0]}
                {s.name === 'LinkedIn' ? 'n' : ''}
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
            <a className="btn btn--primary btn--sm nav__cta" href="#cotizar" onClick={() => setOpen(false)}>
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
        <motion.div key={i} className="hero__bg" initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 0%)' }} exit={{ opacity: 1 }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div className="hero__media" style={{ x: px, y: py }}>
            <div className="kenburns">
              <Photo src={s.img} alt={s.tag} scene={s.scene} vehicle={s.vehicle} />
            </div>
          </motion.div>
          <div className="hero__shade" />
          <div className="hero__sweep" aria-hidden="true">
            <span /> <span /> <span />
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="hero__grain" aria-hidden="true" />
      {ready && (
        <div className="hero__floats container" aria-hidden="true">
          <motion.div className="glass glass--a" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8, ease: EASE }}>
            <Icon name="satellite" size={30} className="glass__ic" />
            <span className="live" /> <strong>GPS en vivo</strong>
            <small>Unidad D-024 · 58 km/h</small>
            <svg viewBox="0 0 160 40">
              <motion.path d="M5 30 C 40 30, 50 8, 80 12 S 130 30, 155 8" stroke="#22d3ee" strokeWidth="3" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.6, duration: 1.6 }} />
            </svg>
          </motion.div>
          <motion.div className="glass glass--b" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 0.8, ease: EASE }}>
            <Icon name="alarm" size={38} />
            <div>
              <strong>Llegada 06:58</strong>
              <small>Ruta Norte · 42 pasajeros</small>
            </div>
          </motion.div>
        </div>
      )}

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
                  <a href="#reservar" className="btn btn--primary">
                    Reservar / cotizar <ArrowRight size={18} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href="#destinos" className="btn btn--glass">
                    Ver destinos
                  </a>
                </Magnetic>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="hero__controls container">
        <div className="hero__count">
          <strong>0{i + 1}</strong> / 0{SLIDES.length}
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
              <input placeholder="Lima" value={f.origen} onChange={up('origen')} />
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
function Destinations() {
  const { open } = useBooking()
  return (
    <section className="section destinations" id="destinos">
      <div className="container">
        <div className="head-row">
          <SectionTitle kicker="Destinos frecuentes" title="¿A dónde llevamos a tu equipo hoy?" />
          <Reveal delay={0.2}>
            <p className="head-row__text">Elige un destino y arma tu reserva en segundos. Atendemos rutas urbanas, parques industriales, aeropuerto y operaciones mineras en todo el país.</p>
          </Reveal>
        </div>
        <div className="dest-grid">
          {DESTINATIONS.map((x, k) => (
            <Reveal key={x.name} delay={(k % 4) * 0.08} className={`dest ${k === 0 || k === 4 ? 'dest--wide' : ''}`}>
              <button type="button" onClick={() => open({ destino: x.name, servicio: x.servicio }, 1)} aria-label={`Reservar a ${x.name}`}>
                <div className="dest__img designed">
                  <Photo src={x.img} alt={x.name} scene="costa" />
                </div>
                <span className="dest__tag">{x.tag}</span>
                <div className="dest__info">
                  <small>{x.region}</small>
                  <strong>{x.name}</strong>
                  <div className="dest__meta">
                    <span>≈ {x.km} km</span>
                    <span>≈ {x.time}</span>
                  </div>
                </div>
                <span className="dest__go">
                  Reservar <ArrowRight size={16} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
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
      <div className="floaters" aria-hidden="true">
        {['bus', 'pin', 'calendar', 'chat', 'email', 'mobile'].map((n, k) => (
          <Icon key={n} name={n} size={k % 2 ? 64 : 84} className={`floater floater--${k}`} />
        ))}
      </div>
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
    <section className="clients">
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
    <section className="section about" id="nosotros" ref={ref}>
      <div className="container about__inner">
        <div className="about__visual">
          <motion.div className="deco-dots" style={{ y: dotsY }} />
          <div className="deco-lines" />
          <motion.div style={{ y: imgY }}>
            <motion.div className="about__img" initial={{ clipPath: 'inset(0 100% 0 0 round 28px)' }} whileInView={{ clipPath: 'inset(0 0% 0 0 round 28px)' }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}>
              <Photo src="/img/nosotros.jpg" alt="Flota de Corporación Delvis" scene="base" vehicle="bus" />
            </motion.div>
          </motion.div>
          <a className="play" href={waLink('Hola, quiero conocer más sobre Corporación Delvis.')} target="_blank" rel="noopener noreferrer" aria-label="Conócenos">
            <Play size={26} fill="currentColor" />
          </a>
          <motion.div className="about__badge" initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', delay: 0.6 }}>
            <strong>
              <Counter value={15} suffix="+" />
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
              Más de 15 años <em>moviendo</em> a las <em>empresas</em> del Perú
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
                <Icon name="satellite" size={34} />
              </span>
              <p>
                <strong>100% de la flota</strong> con GPS y monitoreo 24/7
              </p>
            </Reveal>
            <Reveal delay={0.32} className="feat">
              <span>
                <Icon name="shield" size={34} />
              </span>
              <p>
                <strong>Conductores certificados</strong> y capacitación continua
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.4}>
            <a href="#contacto" className="btn btn--dark">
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
            <Icon name={s.icon} size={52} className="stat__icon" />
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
function Services() {
  const ref = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 64))
    m()
    window.addEventListener('resize', m)
    return () => window.removeEventListener('resize', m)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 90, damping: 25 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <section className="hscroll" id="servicios" ref={ref} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="hscroll__sticky">
        <div className="container hscroll__head">
          <SectionTitle kicker="Nuestros servicios" title="Movilidad a la medida de tu operación" />
          <div className="hscroll__progress">
            <motion.span style={{ width: bar }} />
          </div>
        </div>
        <motion.div className="hscroll__track" ref={track} style={{ x }}>
          {SERVICES.map((s, k) => (
            <TiltCard key={s.title} className="service">
              <div className="service__img designed">
                <Photo src={s.img} alt={s.title} scene={s.scene} vehicle={s.vehicle} />
                <span className="service__num">0{k + 1}</span>
              </div>
              <div className="service__body">
                <div className="service__icon">
                  <Icon name={s.icon} size={26} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href="#reservar" className="service__link">
                  Reservar <ArrowRight size={16} />
                </a>
              </div>
            </TiltCard>
          ))}
          <div className="service service--cta">
            <h3>¿Necesitas algo distinto?</h3>
            <p>Diseñamos una solución a la medida de tu operación.</p>
            <a href="#reservar" className="btn btn--primary">
              Cuéntanos <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Flota ---------- */
function Fleet() {
  const [sel, setSel] = useState(FLEET[0])
  return (
    <section className="section section--dark" id="flota">
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <div className="big-word" aria-hidden="true">FLOTA</div>
      <div className="container">
        <SectionTitle light kicker="Nuestra flota" title="Unidades modernas para cada necesidad" text="Toda la flota cuenta con GPS, revisión técnica vigente y mantenimiento preventivo programado." />
        <div className="fleet">
          <div className="fleet__tabs" role="tablist">
            {FLEET.map((v) => (
              <button key={v.key} role="tab" aria-selected={sel.key === v.key} className={sel.key === v.key ? 'is-active' : ''} onClick={() => setSel(v)}>
                <Icon name={{ bus: 'bus', minibus: 'minibus', van: 'car', pickup: 'pickup' }[v.kind] || 'bus'} size={34} className="fleet__ic" />
                <span>{v.name}</span>
                <small>{v.seats} asientos</small>
              </button>
            ))}
          </div>
          <div className="fleet__stage">
            <div className="fleet__glow" />
            <AnimatePresence mode="wait">
              <motion.div key={sel.key} className="fleet__vehicle" initial={{ x: -320, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 320, opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}>
                <Vehicle kind={sel.kind} />
              </motion.div>
            </AnimatePresence>
            <div className="road road--small">
              <div className="road__lines" />
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel.key} className="fleet__info" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
              <div className="fleet__seats">
                <strong>{sel.seats}</strong>
                <span>pasajeros</span>
              </div>
              <div>
                <h3>{sel.name}</h3>
                <p>{sel.use}</p>
                <ul>
                  {sel.features.map((f, k) => (
                    <motion.li key={f} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + k * 0.07 }}>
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
function Safety() {
  return (
    <section className="section" id="seguridad">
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
            <span /> <span /> <span />
            <em>Central de monitoreo · En vivo</em>
          </div>
          <svg viewBox="0 0 400 300" className="monitor__map">
            <defs>
              <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,.06)" />
              </pattern>
            </defs>
            <rect width="400" height="300" fill="url(#g)" />
            <path d="M0 210 L120 180 L200 220 L400 150" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
            <path d="M150 0 L170 120 L140 300" stroke="rgba(255,255,255,.12)" strokeWidth="8" fill="none" />
            <motion.path d="M30 260 C 90 240, 110 160, 170 150 S 260 90, 360 50" stroke="#2f6bff" strokeWidth="4" fill="none" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
            <circle cx="30" cy="260" r="7" fill="#22d3ee" />
            <circle cx="360" cy="50" r="9" fill="#22c55e" />
            <circle cx="360" cy="50" r="9" fill="none" stroke="#22c55e" className="ping" />
            <circle r="8" fill="#fff" stroke="#2f6bff" strokeWidth="4">
              <animateMotion dur="6s" repeatCount="indefinite" path="M30 260 C 90 240, 110 160, 170 150 S 260 90, 360 50" />
            </circle>
          </svg>
          <div className="monitor__stats">
            <div>
              <small>Velocidad</small>
              <strong>58 km/h</strong>
            </div>
            <div>
              <small>ETA</small>
              <strong>12 min</strong>
            </div>
            <div>
              <small>Estado</small>
              <strong className="ok">En ruta</strong>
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
    <section className="section section--soft" id="proceso" ref={ref}>
      <div className="container">
        <SectionTitle center kicker="Cómo trabajamos" title="De la solicitud a la ruta en marcha" />
        <div className="steps">
          <div className="steps__track">
            <motion.div className="steps__line" style={{ scaleX: w }} />
            <motion.div className="steps__bus" style={{ left: busLeft }}>
              <Vehicle kind="van" />
            </motion.div>
          </div>
          {STEPS.map((s, k) => (
            <Reveal key={s.n} delay={0.15 + k * 0.15} className="step">
              <span className="step__n">{s.n}</span>
              <Icon name={s.icon} size={44} className="step__icon" />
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
    <section className="section testimonials">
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
function Coverage() {
  return (
    <section className="section" id="cobertura">
      <div className="container coverage">
        <div>
          <SectionTitle kicker="Cobertura" title="Operamos en Lima y principales regiones del país" text="Contamos con bases operativas y unidades de respaldo para atender proyectos en costa, sierra y zonas mineras." />
          <Reveal className="chips">
            {CITIES.map((c) => (
              <span key={c.name} className="chip">
                <MapPin size={14} /> {c.name}
              </span>
            ))}
          </Reveal>
        </div>
        <Reveal x={60} y={0} className="map">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="map__svg" aria-hidden="true">
            {CITIES.filter((c) => c.name !== 'Lima').map((c, k) => (
              <motion.line key={c.name} x1="30" y1="58" x2={c.x} y2={c.y} stroke="#2f6bff" strokeWidth=".4" strokeDasharray="1.5 1.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.1, duration: 1 }} />
            ))}
          </svg>
          {CITIES.map((c, k) => (
            <motion.div key={c.name} className={`map__pin ${c.name === 'Lima' ? 'is-hq' : ''}`} style={{ left: `${c.x}%`, top: `${c.y}%` }} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + k * 0.1, type: 'spring' }}>
              <span />
              <em>{c.name}</em>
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
        <Vehicle kind="bus" />
      </div>
      <div className="container cta__inner">
        <Reveal>
          <SplitText text="¿Buscas el mejor transporte para tu personal?" />
          <p>Te enviamos una propuesta a medida en menos de 24 horas.</p>
        </Reveal>
        <Reveal delay={0.15} className="cta__btns">
          <a className="btn btn--light" href={waLink('Hola, quiero una cotización de transporte de personal.')} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Escríbenos por WhatsApp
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
    <section className="section" id="contacto">
      <div className="container contact">
        <div>
          <SectionTitle kicker="Contacto" title="Conversemos sobre tu operación" text="Déjanos tus datos y un asesor comercial se comunicará contigo." />
          <Reveal className="contact__info">
            <a href={`tel:${tel}`}>
              <span>
                <Icon name="phone" size={30} />
              </span>
              <div>
                <small>Llámanos</small>
                {CONTACT.phone}
              </div>
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <span>
                <Icon name="email" size={30} />
              </span>
              <div>
                <small>Escríbenos</small>
                {CONTACT.email}
              </div>
            </a>
            <div>
              <span>
                <Icon name="pin" size={30} />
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
          <p>Transporte de personal corporativo, minero e industrial con seguridad y puntualidad.</p>
          <div className="footer__social">
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name}>
                {s.name[0]}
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
        <MessageCircle size={28} />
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
      <Header />
      <main>
        <HeroSlider ready={!loading} />
        <QuoteBar />
        <Clients />
        <Destinations />
        <About />
        <Stats />
        <Services />
        <Reserve />
        <Fleet />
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
