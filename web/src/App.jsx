import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, CalendarDays, Clock, Mail, MapPin, Menu, MessageCircle, Phone, Send, Users, X, Check } from 'lucide-react'
import Vehicle from './components/Vehicle.jsx'
import { Counter, Icon, Logo, Reveal, SectionTitle, TiltCard } from './components/ui.jsx'
import { CITIES, CONTACT, FLEET, NAV, SAFETY, SECTORS, SERVICES, STATS, STEPS } from './data.js'

const YEAR = new Date().getFullYear()
const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

/* ---------- Pantalla de carga ---------- */
function Preloader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div initial={{ x: '-60vw' }} animate={{ x: '60vw' }} transition={{ duration: 1.9, ease: [0.65, 0, 0.35, 1] }} className="preloader__bus">
        <Vehicle kind="minibus" />
      </motion.div>
      <motion.div className="preloader__brand" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Logo light />
      </motion.div>
      <motion.div className="preloader__bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
    </motion.div>
  )
}

/* ---------- Navegación ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <motion.div className="nav__progress" style={{ scaleX: progress }} />
      <div className="container nav__inner">
        <Logo light={!scrolled} />
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
          <a className="btn btn--primary nav__cta" href="#cotizar" onClick={() => setOpen(false)}>
            Cotizar servicio
          </a>
        </nav>
        <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

/* ---------- Hero ---------- */
const words = ['seguridad', 'puntualidad', 'confort', 'confianza']

function Hero() {
  const [i, setI] = useState(0)
  const { scrollY } = useScroll()
  const busY = useTransform(scrollY, [0, 600], [0, 120])
  const textY = useTransform(scrollY, [0, 600], [0, -80])
  const fade = useTransform(scrollY, [0, 500], [1, 0])
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero" id="inicio">
      <div className="hero__stripes" aria-hidden="true">
        <span /> <span /> <span />
      </div>
      <div className="hero__grid" aria-hidden="true" />
      <div className="container hero__inner">
        <motion.div className="hero__copy" style={{ y: textY, opacity: fade }}>
          <motion.span className="pill" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <span className="dot" /> Transporte de personal · Operación 24/7
          </motion.span>
          <h1>
            {'Movemos a tu equipo con'.split(' ').map((w, k) => (
              <motion.span key={k} className="word" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
                {w}&nbsp;
              </motion.span>
            ))}
            <span className="rotator">
              <AnimatePresence mode="wait">
                <motion.span key={words[i]} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.5 }}>
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            Soluciones de movilidad corporativa, minera e industrial con flota moderna, conductores certificados y monitoreo GPS en tiempo real.
          </motion.p>
          <motion.div className="hero__ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
            <a href="#cotizar" className="btn btn--primary">
              Solicitar cotización <ArrowRight size={18} />
            </a>
            <a href="#servicios" className="btn btn--ghost">
              Ver servicios
            </a>
          </motion.div>
        </motion.div>

        <motion.div className="hero__visual" style={{ y: busY }}>
          <motion.div className="hero__bus" initial={{ x: 400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
            <div className="bob">
              <Vehicle kind="bus" />
            </div>
          </motion.div>
          <div className="road" aria-hidden="true">
            <div className="road__lines" />
          </div>
          <motion.div className="float-card float-card--a" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, type: 'spring' }}>
            <span className="live" /> GPS en vivo
            <small>120+ unidades monitoreadas</small>
          </motion.div>
          <motion.div className="float-card float-card--b" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.5, type: 'spring' }}>
            <Check size={16} /> Llegada 06:58
            <small>Ruta Norte · Turno A</small>
          </motion.div>
        </motion.div>
      </div>
      <a href="#cotizar" className="scroll-hint" aria-label="Bajar">
        <span />
      </a>
    </section>
  )
}

/* ---------- Barra de cotización (estilo buscador de pasajes) ---------- */
function QuoteBar() {
  const [f, setF] = useState({ origen: '', destino: '', fecha: '', pax: '', tipo: 'Personal corporativo' })
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const msg = `Hola Corporación Delvis, quiero cotizar:\n• Servicio: ${f.tipo}\n• Origen: ${f.origen}\n• Destino: ${f.destino}\n• Fecha de inicio: ${f.fecha}\n• Pasajeros: ${f.pax}`
    window.open(waLink(msg), '_blank', 'noopener')
  }
  return (
    <div className="container" id="cotizar">
      <Reveal y={60}>
        <form className="quote" onSubmit={submit}>
          <div className="quote__tabs">
            {['Personal corporativo', 'Minero', 'Turnos industriales', 'Evento / viaje'].map((t) => (
              <button type="button" key={t} className={f.tipo === t ? 'is-active' : ''} onClick={() => setF({ ...f, tipo: t })}>
                <span>{t}</span>
              </button>
            ))}
          </div>
          <div className="quote__fields">
            <label>
              <MapPin size={18} />
              <span>Origen</span>
              <input required placeholder="Ej. San Juan de Lurigancho" value={f.origen} onChange={up('origen')} />
            </label>
            <label>
              <MapPin size={18} />
              <span>Destino</span>
              <input required placeholder="Ej. Planta Lurín" value={f.destino} onChange={up('destino')} />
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
              Cotizar <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </Reveal>
    </div>
  )
}

function Stats() {
  return (
    <section className="stats container">
      {STATS.map((s, k) => (
        <Reveal key={s.label} delay={k * 0.1} className="stat">
          <strong>
            <Counter value={s.value} suffix={s.suffix} />
          </strong>
          <span>{s.label}</span>
        </Reveal>
      ))}
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="servicios">
      <div className="container">
        <SectionTitle kicker="Nuestros servicios" title="Movilidad a la medida de tu operación" text="Desde rutas urbanas para oficinas hasta operaciones mineras en altura: planificamos, operamos y supervisamos el traslado de tu personal." />
        <div className="services">
          {SERVICES.map((s, k) => (
            <Reveal key={s.title} delay={(k % 3) * 0.1}>
              <TiltCard className="service">
                <div className="service__icon">
                  <Icon name={s.icon} size={28} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href="#cotizar" className="service__link">
                  Cotizar <ArrowRight size={16} />
                </a>
                <span className="service__num">0{k + 1}</span>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Fleet() {
  const [sel, setSel] = useState(FLEET[0])
  return (
    <section className="section section--dark" id="flota">
      <div className="container">
        <SectionTitle light kicker="Nuestra flota" title="Unidades modernas para cada necesidad" text="Toda la flota cuenta con GPS, revisión técnica vigente y mantenimiento preventivo programado." />
        <div className="fleet">
          <div className="fleet__tabs" role="tablist">
            {FLEET.map((v) => (
              <button key={v.key} role="tab" aria-selected={sel.key === v.key} className={sel.key === v.key ? 'is-active' : ''} onClick={() => setSel(v)}>
                <span>{v.name}</span>
                <small>{v.seats} asientos</small>
              </button>
            ))}
          </div>
          <div className="fleet__stage">
            <div className="fleet__glow" />
            <AnimatePresence mode="wait">
              <motion.div key={sel.key} className="fleet__vehicle" initial={{ x: -300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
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
            <motion.path id="ruta" d="M30 260 C 90 240, 110 160, 170 150 S 260 90, 360 50" stroke="#ff6b00" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray="1" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
            <circle cx="30" cy="260" r="7" fill="#ffc400" />
            <circle cx="360" cy="50" r="9" fill="#22c55e" />
            <circle cx="360" cy="50" r="9" fill="none" stroke="#22c55e" className="ping" />
            <circle r="8" fill="#fff" stroke="#ff6b00" strokeWidth="4">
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

function Process() {
  return (
    <section className="section section--soft" id="proceso">
      <div className="container">
        <SectionTitle center kicker="Cómo trabajamos" title="De la solicitud a la ruta en marcha" />
        <div className="steps">
          <motion.div className="steps__line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeInOut' }} />
          {STEPS.map((s, k) => (
            <Reveal key={s.n} delay={0.2 + k * 0.2} className="step">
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

function Sectors() {
  const row = [...SECTORS, ...SECTORS]
  return (
    <section className="sectors" aria-label="Sectores que atendemos">
      <p>Sectores que confían en nuestra movilidad</p>
      <div className="marquee">
        <div className="marquee__track">
          {row.map((s, k) => (
            <span key={k}>
              {s} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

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
              <motion.line key={c.name} x1="30" y1="58" x2={c.x} y2={c.y} stroke="#ff6b00" strokeWidth=".4" strokeDasharray="1.5 1.5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.1, duration: 1 }} />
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

function CTA() {
  return (
    <section className="cta">
      <div className="cta__bus" aria-hidden="true">
        <Vehicle kind="van" />
      </div>
      <div className="container cta__inner">
        <Reveal>
          <h2>¿Listo para mejorar la movilidad de tu personal?</h2>
          <p>Recibe una propuesta en menos de 24 horas.</p>
        </Reveal>
        <Reveal delay={0.15} className="cta__btns">
          <a className="btn btn--dark" href={waLink('Hola, quiero una cotización de transporte de personal.')} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> Escríbenos por WhatsApp
          </a>
          <a className="btn btn--outline" href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
            <Phone size={18} /> {CONTACT.phone}
          </a>
        </Reveal>
      </div>
    </section>
  )
}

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
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>
              <Phone size={20} /> {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`}>
              <Mail size={20} /> {CONTACT.email}
            </a>
            <span>
              <MapPin size={20} /> {CONTACT.address}
            </span>
            <span>
              <Clock size={20} /> {CONTACT.hours}
            </span>
          </Reveal>
        </div>
        <Reveal x={40} y={0}>
          <form className="form" onSubmit={submit}>
            <div className="form__row">
              <input name="nombre" required placeholder="Nombre y apellido" />
              <input name="empresa" required placeholder="Empresa" />
            </div>
            <div className="form__row">
              <input name="telefono" required placeholder="Teléfono" />
              <input name="correo" type="email" required placeholder="Correo corporativo" />
            </div>
            <textarea name="mensaje" rows="4" placeholder="Cuéntanos: número de colaboradores, horarios, sedes…" />
            <button className="btn btn--primary" type="submit">
              {sent ? 'Abriendo tu correo…' : 'Enviar solicitud'} <Send size={18} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo light />
          <p>Transporte de personal corporativo, minero e industrial con seguridad y puntualidad.</p>
        </div>
        <div>
          <h5>Empresa</h5>
          {NAV.slice(0, 4).map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
        <div>
          <h5>Servicios</h5>
          {SERVICES.slice(0, 4).map((s) => (
            <a key={s.title} href="#servicios">
              {s.title}
            </a>
          ))}
        </div>
        <div>
          <h5>Contacto</h5>
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span>{CONTACT.address}</span>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} Corporación Delvis. Todos los derechos reservados.</span>
        <a href="#contacto">Libro de reclamaciones</a>
      </div>
    </footer>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  return (
    <>
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <QuoteBar />
        <Stats />
        <Services />
        <Fleet />
        <Safety />
        <Sectors />
        <Process />
        <Coverage />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <motion.a className="wa-float" href={waLink('Hola Corporación Delvis, necesito información.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.5, type: 'spring' }} whileHover={{ scale: 1.1 }}>
        <MessageCircle size={28} />
      </motion.a>
    </>
  )
}
