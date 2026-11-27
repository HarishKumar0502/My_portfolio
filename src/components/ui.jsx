import { useRef } from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  )
}

export function Card({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <Tag ref={ref} onMouseMove={onMove} className={`card ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export function SectionHeader({ eyebrow, title, accent, kicker, align = 'left' }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h-section mt-4">
        {title} {accent && <span className="serif-accent">{accent}</span>}
      </h2>
      {kicker && (
        <p className={`mt-5 max-w-xl text-zinc-400 ${align === 'center' ? 'mx-auto' : ''}`}>{kicker}</p>
      )}
    </Reveal>
  )
}
