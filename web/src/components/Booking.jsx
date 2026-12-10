import { createContext, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowLeftRight, CalendarDays, Check, Clock, Mail, MapPin, Minus, Plus, Repeat, User } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { VehiclePhoto } from './Vehicle.jsx'
import { Icon } from './ui.jsx'
import { CONTACT, DESTINATIONS, SERVICE_TYPES } from '../data.js'

/* ---------- Estado compartido de la reserva ---------- */
const BookingCtx = createContext(null)
const INITIAL = {
  servicio: 'Minero',
  origen: 'Moquegua',
  destino: '',
  viaje: 'Ida y vuelta',
  frecuencia: 'Diario (L–V)',
  fecha: '',
  hora: '06:30',
  pax: 20,
  notas: '',
  nombre: '',
  empresa: '',
  telefono: '',
  correo: '',
}

export function BookingProvider({ children }) {
  const [data, setData] = useState(INITIAL)
  const [step, setStep] = useState(0)
  const set = (patch) => setData((d) => ({ ...d, ...patch }))
  const open = (patch = {}, toStep = 1) => {
    set(patch)
    setStep(toStep)
    document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
  }
  const value = useMemo(() => ({ data, set, step, setStep, open }), [data, step])
  return <BookingCtx.Provider value={value}>{children}</BookingCtx.Provider>
}
export const useBooking = () => useContext(BookingCtx)

/* ---------- Unidad recomendada según pasajeros ---------- */
export function recommend(pax, servicio) {
  if (servicio === 'Alquiler de camioneta') {
    const units = Math.ceil(pax / 4)
    return { kind: 'pickup', label: units > 1 ? `${units} camionetas 4x4` : 'Camioneta 4x4', units }
  }
  if (servicio === 'Minero' && pax <= 4) return { kind: 'pickup', label: 'Camioneta 4x4', units: 1 }
  if (pax <= 15) return { kind: 'van', label: 'Van / Sprinter', units: 1 }
  if (pax <= 30) return { kind: 'minibus', label: 'Minibús', units: 1 }
  const units = Math.ceil(pax / 50)
  return { kind: 'bus', label: units > 1 ? `${units} Buses ejecutivos` : 'Bus ejecutivo', units }
}

function buildMessage(d) {
  const r = recommend(d.pax, d.servicio)
  return [
    'Hola Corporación Delvis, quiero reservar / cotizar un servicio:',
    '',
    `• Servicio: ${d.servicio}`,
    `• Ruta: ${d.origen} → ${d.destino} (${d.viaje})`,
    `• Frecuencia: ${d.frecuencia}`,
    `• Inicio: ${d.fecha || 'por definir'} a las ${d.hora}`,
    `• Pasajeros: ${d.pax} (sugerido: ${r.label})`,
    d.notas ? `• Detalles: ${d.notas}` : null,
    '',
    `Contacto: ${[d.nombre, d.empresa].filter(Boolean).join(' – ')}`,
    `Tel: ${d.telefono}${d.correo ? ` · Correo: ${d.correo}` : ''}`,
  ]
    .filter((l) => l !== null)
    .join('\n')
}

const STEPS = ['Servicio', 'Ruta', 'Detalles', 'Enviar']

/* ---------- Asistente de reserva ---------- */
export function BookingWizard() {
  const { data: d, set, step, setStep } = useBooking()
  const [dir, setDir] = useState(1)
  const [touched, setTouched] = useState(false)
  const r = recommend(d.pax, d.servicio)

  const valid = [true, d.origen.trim() && d.destino.trim(), d.fecha && d.hora && d.pax > 0, d.nombre.trim() && d.telefono.trim()][step]
  const go = (n) => {
    if (n > step && !valid) {
      setTouched(true)
      return
    }
    setTouched(false)
    setDir(n > step ? 1 : -1)
    setStep(n)
  }
  const msg = buildMessage(d)
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Reserva ${d.servicio}: ${d.origen} → ${d.destino}`)}&body=${encodeURIComponent(msg)}`

  return (
    <div className="booking">
      <div className="booking__main">
        <ol className="booking__steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i === step ? 'is-active' : i < step ? 'is-done' : ''}>
              <button type="button" onClick={() => go(i)}>
                <span>{i < step ? <Check size={14} /> : i + 1}</span>
                {s}
              </button>
            </li>
          ))}
          <motion.i className="booking__bar" animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
        </ol>

        <div className="booking__body">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -dir * 60 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              {step === 0 && (
                <>
                  <h3>¿Qué tipo de servicio necesitas?</h3>
                  <div className="svc-grid">
                    {SERVICE_TYPES.map((s) => (
                      <button type="button" key={s.key} className={`svc ${d.servicio === s.key ? 'is-active' : ''}`} onClick={() => set({ servicio: s.key })}>
                        <span className="svc__icon">
                          <Icon name={s.icon} size={24} />
                        </span>
                        <strong>{s.key}</strong>
                        <small>{s.text}</small>
                        {d.servicio === s.key && (
                          <motion.span layoutId="svc-check" className="svc__check">
                            <Check size={14} />
                          </motion.span>
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <h3>¿A qué lugar llevamos a tu equipo?</h3>
                  <div className="route-fields">
                    <label className={`bf ${touched && !d.origen.trim() ? 'is-error' : ''}`}>
                      <MapPin size={18} />
                      <span>Origen / punto de recojo</span>
                      <input value={d.origen} onChange={(e) => set({ origen: e.target.value })} placeholder="Ej. San Juan de Lurigancho" />
                    </label>
                    <button type="button" className="swap" aria-label="Intercambiar origen y destino" onClick={() => set({ origen: d.destino, destino: d.origen })}>
                      <ArrowLeftRight size={18} />
                    </button>
                    <label className={`bf ${touched && !d.destino.trim() ? 'is-error' : ''}`}>
                      <MapPin size={18} />
                      <span>Destino</span>
                      <input list="destinos" value={d.destino} onChange={(e) => set({ destino: e.target.value })} placeholder="Ej. Planta Lurín" />
                      <datalist id="destinos">
                        {DESTINATIONS.map((x) => (
                          <option key={x.name} value={x.name} />
                        ))}
                      </datalist>
                    </label>
                  </div>
                  <p className="hint">Destinos frecuentes</p>
                  <div className="dest-chips">
                    {DESTINATIONS.map((x) => (
                      <button type="button" key={x.name} className={d.destino === x.name ? 'is-active' : ''} onClick={() => set({ destino: x.name })}>
                        {x.name}
                      </button>
                    ))}
                  </div>
                  <div className="toggles">
                    <Segmented icon={<Repeat size={16} />} options={['Solo ida', 'Ida y vuelta']} value={d.viaje} onChange={(v) => set({ viaje: v })} />
                    <Segmented icon={<CalendarDays size={16} />} options={['Una vez', 'Diario (L–V)', 'Turnos 24/7']} value={d.frecuencia} onChange={(v) => set({ frecuencia: v })} />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h3>Fecha, horario y pasajeros</h3>
                  <div className="detail-grid">
                    <label className={`bf ${touched && !d.fecha ? 'is-error' : ''}`}>
                      <CalendarDays size={18} />
                      <span>Fecha de inicio</span>
                      <input type="date" value={d.fecha} onChange={(e) => set({ fecha: e.target.value })} />
                    </label>
                    <label className="bf">
                      <Clock size={18} />
                      <span>Hora de recojo</span>
                      <input type="time" value={d.hora} onChange={(e) => set({ hora: e.target.value })} />
                    </label>
                  </div>
                  <div className="pax">
                    <div>
                      <strong>Pasajeros</strong>
                      <small>Te sugerimos la unidad ideal</small>
                    </div>
                    <div className="stepper">
                      <button type="button" aria-label="Menos" onClick={() => set({ pax: Math.max(1, d.pax - 1) })}>
                        <Minus size={18} />
                      </button>
                      <input type="number" min="1" value={d.pax} onChange={(e) => set({ pax: Math.max(1, +e.target.value || 1) })} />
                      <button type="button" aria-label="Más" onClick={() => set({ pax: d.pax + 1 })}>
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                  <input className="range" type="range" min="1" max="200" value={d.pax} onChange={(e) => set({ pax: +e.target.value })} style={{ '--p': `${(Math.min(d.pax, 200) / 200) * 100}%` }} />
                  <label className="bf bf--area">
                    <span>Detalles adicionales (opcional)</span>
                    <textarea rows="2" value={d.notas} onChange={(e) => set({ notas: e.target.value })} placeholder="Paraderos, turnos, requisitos de mina…" />
                  </label>
                </>
              )}

              {step === 3 && (
                <>
                  <h3>Tus datos para enviarte la cotización</h3>
                  <div className="detail-grid">
                    <label className={`bf ${touched && !d.nombre.trim() ? 'is-error' : ''}`}>
                      <User size={18} />
                      <span>Nombre</span>
                      <input value={d.nombre} onChange={(e) => set({ nombre: e.target.value })} placeholder="Nombre y apellido" />
                    </label>
                    <label className="bf">
                      <Icon name="Building2" size={18} />
                      <span>Empresa</span>
                      <input value={d.empresa} onChange={(e) => set({ empresa: e.target.value })} placeholder="Razón social" />
                    </label>
                    <label className={`bf ${touched && !d.telefono.trim() ? 'is-error' : ''}`}>
                      <FaWhatsapp size={18} />
                      <span>Teléfono / WhatsApp</span>
                      <input type="tel" value={d.telefono} onChange={(e) => set({ telefono: e.target.value })} placeholder="+51 9…" />
                    </label>
                    <label className="bf">
                      <Mail size={18} />
                      <span>Correo</span>
                      <input type="email" value={d.correo} onChange={(e) => set({ correo: e.target.value })} placeholder="nombre@empresa.com" />
                    </label>
                  </div>
                  {valid ? (
                    <div className="send">
                      <a className="send__btn send__btn--wa" href={wa} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp size={24} />
                        <span>
                          Enviar por WhatsApp<small>Respuesta inmediata</small>
                        </span>
                      </a>
                      <a className="send__btn send__btn--mail" href={mail}>
                        <Mail size={22} />
                        <span>
                          Enviar por correo<small>{CONTACT.email}</small>
                        </span>
                      </a>
                    </div>
                  ) : (
                    <p className="hint">Completa tu nombre y teléfono para habilitar el envío.</p>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>
          {touched && !valid && <p className="error">Completa los campos marcados para continuar.</p>}
        </div>

        <div className="booking__nav">
          <button type="button" className="btn btn--ghost-dark" onClick={() => go(step - 1)} disabled={step === 0}>
            <ArrowLeft size={18} /> Atrás
          </button>
          {step < STEPS.length - 1 && (
            <button type="button" className="btn btn--primary" onClick={() => go(step + 1)}>
              Continuar <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      <Ticket d={d} r={r} />
    </div>
  )
}

function Segmented({ icon, options, value, onChange }) {
  return (
    <div className="seg">
      {icon}
      {options.map((o) => (
        <button type="button" key={o} className={value === o ? 'is-active' : ''} onClick={() => onChange(o)}>
          {value === o && <motion.span layoutId={`seg-${options[0]}`} className="seg__bg" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
          <span>{o}</span>
        </button>
      ))}
    </div>
  )
}

/* ---------- Boleto con resumen en vivo ---------- */
function Ticket({ d, r }) {
  const dest = DESTINATIONS.find((x) => x.name === d.destino)
  return (
    <aside className="ticket" aria-live="polite">
      <div className="ticket__head">
        <span>Tu reserva</span>
        <em>{d.servicio}</em>
      </div>
      <div className="ticket__route">
        <div>
          <small>Desde</small>
          <strong>{d.origen || '—'}</strong>
        </div>
        <svg viewBox="0 0 120 30" className="ticket__line" aria-hidden="true">
          <path d="M5 15 H115" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" />
          <circle cx="5" cy="15" r="4" fill="var(--accent-3)" />
          <circle cx="115" cy="15" r="4" fill="var(--accent)" />
          <circle r="5" fill="#fff" stroke="var(--accent)" strokeWidth="3">
            <animateMotion dur="2.6s" repeatCount="indefinite" path="M5 15 H115" />
          </circle>
        </svg>
        <div className="ar">
          <small>Hacia</small>
          <strong>{d.destino || '¿Destino?'}</strong>
        </div>
      </div>
      {dest && (
        <div className="ticket__meta">
          <span>≈ {dest.km} km</span>
          <span>≈ {dest.time}</span>
          <span>{dest.region}</span>
        </div>
      )}
      <div className="ticket__vehicle">
        <AnimatePresence mode="wait">
          <motion.div key={r.kind} initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 140, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <VehiclePhoto kind={r.kind} />
          </motion.div>
        </AnimatePresence>
        <div className="ticket__road" />
      </div>
      <div className="ticket__rows">
        <div>
          <small>Unidad sugerida</small>
          <strong>{r.label}</strong>
        </div>
        <div>
          <small>Pasajeros</small>
          <strong>{d.pax}</strong>
        </div>
        <div>
          <small>Viaje</small>
          <strong>{d.viaje}</strong>
        </div>
        <div>
          <small>Frecuencia</small>
          <strong>{d.frecuencia}</strong>
        </div>
        <div>
          <small>Inicio</small>
          <strong>{d.fecha || '—'}</strong>
        </div>
        <div>
          <small>Recojo</small>
          <strong>{d.hora}</strong>
        </div>
      </div>
      <div className="ticket__cut" aria-hidden="true" />
      <p className="ticket__foot">Cotización sin compromiso · Respuesta en menos de 24 h</p>
    </aside>
  )
}
