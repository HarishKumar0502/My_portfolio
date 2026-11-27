import { Award, BookOpen, GraduationCap, Sparkles } from 'lucide-react'
import { Card, Reveal, SectionHeader } from './ui'
import { certifications, education, experience, projects } from '../data'

const stats = [
  { value: projects.length, label: 'Projects' },
  { value: experience.length, label: 'Industry roles' },
  { value: certifications.length, label: 'Certifications' },
]

export default function About() {
  return (
    <section id="about" className="py-28 md:py-36">
      <div className="container-x">
        <SectionHeader eyebrow="About" title="I turn pixels and text into" accent="decisions." />

        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-4">
            <Card className="h-full p-7 md:p-9">
              <Sparkles size={18} className="text-volt" />
              <p className="mt-6 text-xl leading-relaxed text-zinc-300 md:text-2xl md:leading-snug">
                A motivated <span className="text-white">Computer Science</span> engineer with strong
                analytical skills and a solid grounding in programming and{' '}
                <span className="text-white">AI fundamentals</span> — eager to learn, adapt, and apply that
                knowledge to real-world engineering problems.
              </p>
              <p className="mt-5 text-zinc-500">
                My work spans computer vision (YOLO, OpenCV, CNNs), LLM apps (LangChain, RAG, Groq) and the
                FastAPI services behind them. I'm currently interning at Hanodale Solutions and Global Tech
                Professionals while completing my integrated M.Tech.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-2">
            <Card className="flex h-full flex-col justify-between gap-8 p-7">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Currently</span>
                <span className="chip !text-volt">live</span>
              </div>
              <ul className="space-y-4">
                {experience
                  .filter((e) => e.current)
                  .map((e) => (
                    <li key={e.company}>
                      <p className="font-medium text-white">{e.role}</p>
                      <p className="text-sm text-zinc-500">{e.company}</p>
                    </li>
                  ))}
              </ul>
            </Card>
          </Reveal>

          {stats.map((s, i) => (
            <Reveal key={s.label} delay={0.1 + i * 0.06} className="md:col-span-2">
              <Card className="p-7">
                <p className="text-5xl font-semibold tracking-tighter text-white md:text-6xl">{s.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">{s.label}</p>
              </Card>
            </Reveal>
          ))}

          <Reveal delay={0.1} className="md:col-span-3">
            <Card className="h-full p-7">
              <div className="flex items-center gap-2 text-zinc-500">
                <GraduationCap size={16} />
                <span className="eyebrow">Education</span>
              </div>
              <p className="mt-5 text-lg font-medium text-white">{education.degree}</p>
              <p className="mt-1 text-zinc-400">{education.school}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="chip">{education.period}</span>
                <span className="chip">{education.place}</span>
                <span className="chip !text-volt">CGPA {education.cgpa}</span>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-3">
            <Card className="h-full p-7">
              <div className="flex items-center gap-2 text-zinc-500">
                <Award size={16} />
                <span className="eyebrow">Certifications</span>
              </div>
              <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {certifications.map((c) => (
                  <li key={c.name} className="flex items-start gap-2.5">
                    <BookOpen size={14} className="mt-1 shrink-0 text-volt/70" />
                    <span>
                      <span className="block text-sm text-white">{c.name}</span>
                      <span className="block text-xs text-zinc-500">{c.issuer}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
