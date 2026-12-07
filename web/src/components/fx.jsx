import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Título que se revela palabra por palabra con máscara.
export function SplitText({ text, as = 'h2', className = '', delay = 0 }) {
  const M = motion[as]
  const words = text.split(' ')
  return (
    <M className={`split ${className}`} initial="hide" whileInView="show" viewport={{ once: true, margin: '-60px' }} aria-label={text}>
      {words.map((w, i) => (
        <span className="split__w" key={i} aria-hidden="true">
          <motion.span
            variants={{ hide: { y: '110%', rotate: 4 }, show: { y: 0, rotate: 0, transition: { delay: delay + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </M>
  )
}

// Botón / enlace magnético que sigue al cursor.
export function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.span ref={ref} className="magnetic" style={{ x, y }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.span>
  )
}
