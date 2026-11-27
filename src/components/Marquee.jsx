import { marquee } from '../data'

export default function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="relative border-y border-white/[0.06] bg-ink-900/40 py-5" aria-hidden="true">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap text-2xl font-medium tracking-tight text-zinc-500 md:text-3xl">
              {t}
              <span className="text-base text-volt">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
