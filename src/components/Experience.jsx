import { Reveal, SectionHeader } from './ui'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="container-x">
        <SectionHeader eyebrow="Experience" title="Where I've" accent="shipped." />

        <ol className="border-t border-white/[0.08]">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.company} delay={i * 0.06}>
              <div className="group grid gap-6 border-b border-white/[0.08] py-10 transition-colors md:grid-cols-12 md:py-12">
                <div className="md:col-span-3">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-zinc-500">{e.period}</p>
                  <p className="mt-2 text-sm text-zinc-600">{e.meta}</p>
                  {e.current && (
                    <span className="chip mt-4 !border-volt/30 !text-volt">
                      <span className="h-1.5 w-1.5 rounded-full bg-volt" /> Current
                    </span>
                  )}
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-volt md:text-3xl">
                    {e.role}
                  </h3>
                  <p className="mt-1 font-serif text-xl italic text-zinc-400">{e.company}</p>
                  <ul className="mt-6 space-y-3">
                    {e.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-zinc-400">
                        <span className="mt-2.5 h-px w-4 shrink-0 bg-volt/60" />
                        <span className="leading-relaxed">{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {e.tags.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
