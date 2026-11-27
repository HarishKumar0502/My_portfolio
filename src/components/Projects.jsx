import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, Bot, BrainCircuit, LineChart, ScanEye, Server } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { Card, SectionHeader } from './ui'
import { categories, profile, projects } from '../data'

const icons = { vision: ScanEye, genai: Bot, ml: LineChart, web: Server }
const catLabel = Object.fromEntries(categories.map((c) => [c.id, c.label]))

function ProjectCard({ p, index }) {
  const Icon = icons[p.category] || BrainCircuit
  const big = p.featured
  return (
    <Card className={`group flex h-full flex-col p-6 md:p-7 ${big ? 'min-h-[340px]' : ''}`}>
      {big && (
        <>
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
          <Icon
            strokeWidth={0.8}
            className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-white/[0.04] transition-all duration-700 group-hover:scale-110 group-hover:text-volt/[0.08]"
          />
        </>
      )}
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-volt">
            <Icon size={18} />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">
            {String(index + 1).padStart(2, '0')} · {catLabel[p.category]}
          </span>
        </div>
        {p.github ? (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.title} on GitHub`}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all hover:border-volt hover:bg-volt hover:text-ink-950"
          >
            <ArrowUpRight size={16} />
          </a>
        ) : (
          <span className="chip shrink-0">private</span>
        )}
      </div>

      <div className="relative mt-auto pt-10">
        <p className="font-serif text-lg italic text-zinc-500">{p.tagline}</p>
        <h3 className={`mt-1 font-semibold tracking-tight text-white ${big ? 'text-3xl md:text-4xl' : 'text-xl'}`}>
          {p.title}
        </h3>
        {p.role && <p className="mt-1 text-xs text-volt/80">{p.role}</p>}
        <p className={`mt-3 leading-relaxed text-zinc-400 ${big ? 'max-w-xl' : 'text-sm'}`}>{p.desc}</p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </Card>
  )
}

export default function Projects() {
  const [cat, setCat] = useState('all')
  const list = cat === 'all' ? projects : projects.filter((p) => p.category === cat)

  return (
    <section id="work" className="py-28 md:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Selected work"
            title="Things I've"
            accent="built."
            kicker="Production-minded AI projects: vision models, RAG pipelines, and the backends that serve them."
          />
          <LayoutGroup id="filters">
            <div className="-mt-4 mb-12 flex flex-wrap gap-1 rounded-full border border-white/10 bg-ink-900/60 p-1 md:mb-16 md:mt-0">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCat(c.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                    cat === c.id ? 'text-ink-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat === c.id && (
                    <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-volt" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                  )}
                  <span className="relative">{c.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={p.featured && cat === 'all' && i === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <ProjectCard p={p} index={projects.indexOf(p)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center">
          <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn-ghost group">
            <FiGithub size={16} /> All repositories
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
