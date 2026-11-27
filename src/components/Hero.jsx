import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../data'

const ease = [0.22, 1, 0.36, 1]

function LocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: profile.timezone,
    }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t} IST</span>
}

const word = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 1, ease, delay: 0.15 + i * 0.08 } }),
}

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-28">
      {/* Background: aurora + dot grid */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="dot-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-[560px] w-[860px] -translate-x-1/2 animate-aurora rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.14),transparent)] will-change-transform" />
        <div
          className="absolute -right-40 top-40 h-[420px] w-[520px] animate-aurora rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.16),transparent)] will-change-transform"
          style={{ animationDelay: '-6s' }}
        />
      </div>

      <div className="container-x flex flex-1 flex-col justify-center">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.a
              href="#experience"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-1 pr-3 text-xs text-zinc-300 backdrop-blur hover:border-white/20"
            >
              <span className="flex items-center gap-1.5 rounded-full bg-volt/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-volt">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-volt" />
                </span>
                Now
              </span>
              {profile.current.title} @ {profile.current.company}
              <ArrowUpRight size={13} className="text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.a>

            <h1 className="mt-7 text-[clamp(3.2rem,11vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-white">
              {['Harish', 'Kumar R.'].map((w, i) => (
                <span key={w} className="block overflow-hidden pb-[0.06em]">
                  <motion.span custom={i} variants={word} initial="hidden" animate="show" className="block">
                    {i === 1 ? (
                      <>
                        Kumar <span className="serif-accent font-normal tracking-[-0.02em]">R.</span>
                      </>
                    ) : (
                      w
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.5 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-400 md:text-xl"
            >
              AI Engineer building{' '}
              <span className="font-serif text-[1.15em] italic text-white">computer vision systems</span> and{' '}
              <span className="font-serif text-[1.15em] italic text-white">LLM-powered apps</span> — from dataset
              and model training to the APIs that put them in production.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.65 }}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <a href="#work" className="btn-primary group">
                See my work
                <ArrowDownRight size={16} className="transition-transform group-hover:rotate-[-45deg]" />
              </a>
              <a href={profile.resume} download="Harish_Kumar_Resume.pdf" className="btn-ghost group">
                <Download size={16} className="transition-transform group-hover:translate-y-0.5" />
                Download résumé
              </a>
              <div className="ml-1 flex items-center gap-1">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white">
                  <FiGithub size={18} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full text-zinc-400 transition hover:bg-white/5 hover:text-white">
                  <FiLinkedin size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 1.1, ease, delay: 0.35 }}
            className="relative mx-auto w-full max-w-[300px] lg:col-span-4 lg:ml-auto lg:mr-0"
          >
            <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-ink-850 p-2 shadow-2xl shadow-black/50 transition-transform duration-700 hover:rotate-0">
              <img
                src={profile.photo}
                alt="Portrait of Harish Kumar R"
                className="h-full w-full rounded-[1.6rem] object-cover object-[50%_20%] grayscale transition duration-700 group-hover:grayscale-0"
              />
              <div className="absolute inset-x-2 bottom-2 rounded-b-[1.6rem] bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-volt">AI Engineer</p>
                <p className="mt-1 text-sm text-white">Vision · LLMs · MLOps</p>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
              className="absolute -left-6 top-10 rounded-2xl border border-white/10 bg-ink-900/90 px-3 py-2 font-mono text-[11px] text-zinc-300 shadow-xl backdrop-blur"
            >
              <span className="text-volt">●</span> model.train()
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
              className="absolute -right-4 bottom-24 rounded-2xl border border-white/10 bg-ink-900/90 px-3 py-2 font-mono text-[11px] text-zinc-300 shadow-xl backdrop-blur"
            >
              <span className="text-iris">◆</span> yolov8 · rag
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom meta strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="container-x mt-16 flex items-center justify-between border-t border-white/[0.06] py-5 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500"
      >
        <span className="flex items-center gap-2">
          <MapPin size={12} /> {profile.location}
        </span>
        <span className="hidden sm:block">
          <LocalTime />
        </span>
        <a href="#about" className="flex items-center gap-2 hover:text-white">
          Scroll <ArrowDownRight size={12} />
        </a>
      </motion.div>
    </section>
  )
}
