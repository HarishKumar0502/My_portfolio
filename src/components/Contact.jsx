import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi'
import { Reveal } from './ui'
import { profile } from '../data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const links = [
    { icon: FiGithub, label: 'GitHub', href: profile.github },
    { icon: FiLinkedin, label: 'LinkedIn', href: profile.linkedin },
    { icon: FiMail, label: 'Email', href: `mailto:${profile.email}` },
    { icon: FiPhone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  ]

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/[0.06] pt-28 md:pt-40">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[500px] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.12),transparent_60%)]" />
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-6 text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-white">
            Let's build something
            <br />
            <span className="serif-accent">intelligent.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-zinc-400">
            Open to AI / ML engineering roles, freelance computer vision work and interesting collaborations.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary group !px-6 !py-4 text-base">
            Say hello
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button onClick={copy} className="btn-ghost !px-6 !py-4 font-mono text-sm">
            {copied ? <Check size={16} className="text-volt" /> : <Copy size={16} />}
            {copied ? 'Copied!' : profile.email}
          </button>
        </Reveal>

        <Reveal delay={0.15} className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-4">
          {links.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between bg-ink-950 p-6 transition-colors hover:bg-ink-900"
            >
              <span className="flex items-center gap-3 text-zinc-300 group-hover:text-white">
                <Icon size={18} /> {label}
              </span>
              <ArrowUpRight size={16} className="text-zinc-600 transition group-hover:text-volt" />
            </a>
          ))}
        </Reveal>

        <div className="mt-16 flex items-center justify-between border-t border-white/[0.06] py-8">
          <p className="text-sm text-zinc-500">{profile.name}</p>
          <a href="#top" className="flex items-center gap-2 text-sm text-zinc-500 hover:text-white" aria-label="Back to top">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="text-outline pointer-events-none select-none whitespace-nowrap text-center text-[15.5vw] font-semibold leading-[0.8] tracking-[-0.06em]"
      >
        Harish Kumar
      </p>
    </footer>
  )
}
