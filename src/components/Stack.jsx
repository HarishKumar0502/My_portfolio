import { Boxes, Code2, Cpu, Database, Layers, ScanEye, Wrench } from 'lucide-react'
import { Card, Reveal, SectionHeader } from './ui'
import { skills } from '../data'

const icons = {
  'Programming Languages': Code2,
  'Machine Learning': Cpu,
  'Computer Vision': ScanEye,
  Frameworks: Layers,
  Tools: Wrench,
  Database: Database,
}

export default function Stack() {
  return (
    <section id="stack" className="py-28 md:py-36">
      <div className="container-x">
        <SectionHeader eyebrow="Technical skills" title="The stack I" accent="reach for." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => {
            const Icon = icons[s.group] || Boxes
            return (
              <Reveal key={s.group} delay={i * 0.05} className={s.wide ? 'sm:col-span-2 lg:col-span-3' : ''}>
                <Card className="h-full p-7">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-white">{s.group}</h3>
                    <Icon size={18} className="text-volt" />
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.items.map((t) => (
                      <span
                        key={t}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-volt/40 hover:text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
