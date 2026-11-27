import { useEffect, useState } from 'react'
import { ArrowUpRight, GitFork, Star } from 'lucide-react'
import { FiGithub } from 'react-icons/fi'
import { Card, Reveal, SectionHeader } from './ui'
import { profile, projects } from '../data'

const describe = (r) =>
  r.description || projects.find((p) => p.github?.endsWith(`/${r.name}`))?.desc || 'Repository on GitHub.'

const langColor = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  TypeScript: '#3178c6',
  'Jupyter Notebook': '#DA5B0B',
}

const HIDDEN = ['My_portfolio', 'HARISH-KUMAR-R', 'HarishKumar0502']

// Shown if the GitHub API is unreachable or rate-limited.
const fallback = {
  user: { public_repos: 18, followers: 2, following: 7 },
  repos: [
    { name: '50_rupee_detection', language: 'Python', stargazers_count: 0, forks_count: 0, description: null },
    { name: 'Identity-Preserving-Multi-Object-Tracking', language: 'Python', stargazers_count: 0, forks_count: 0, description: null },
    { name: 'Open-Set-Person-Re-Identification', language: 'Python', stargazers_count: 0, forks_count: 0, description: null },
    { name: 'Yotube_AI-powered-tutor', language: 'Python', stargazers_count: 0, forks_count: 0, description: null },
    { name: 'electricity-demand-forecasting-', language: 'Python', stargazers_count: 0, forks_count: 0, description: 'Predicting electrical power demand over future periods.' },
    { name: 'BUDDY-AI-INTERVIEWER', language: 'HTML', stargazers_count: 0, forks_count: 0, description: 'AI virtual interview assistant that simulates real-time job interviews.' },
  ],
}

function useGitHub(user) {
  const [data, setData] = useState(fallback)
  const [live, setLive] = useState(false)
  useEffect(() => {
    const ctrl = new AbortController()
    const get = (u) => fetch(u, { signal: ctrl.signal }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    Promise.all([
      get(`https://api.github.com/users/${user}`),
      get(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
    ])
      .then(([u, repos]) => {
        setData({ user: u, repos: repos.filter((r) => !r.fork && !HIDDEN.includes(r.name)) })
        setLive(true)
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [user])
  return { ...data, live }
}

export default function GitHub() {
  const { user, repos, live } = useGitHub(profile.githubUser)

  const langs = Object.entries(
    repos.reduce((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] || 0) + 1
      return acc
    }, {}),
  ).sort((a, b) => b[1] - a[1])
  const totalLang = langs.reduce((s, [, n]) => s + n, 0) || 1

  const stats = [
    { label: 'Public repos', value: user.public_repos },
    { label: 'Followers', value: user.followers },
    { label: 'Following', value: user.following },
  ]

  return (
    <section id="github" className="py-28 md:py-36">
      <div className="container-x">
        <SectionHeader eyebrow="Open source" title="Building in" accent="public." />

        <div className="grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-1">
            <Card className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-white">
                  <FiGithub size={18} /> @{profile.githubUser}
                </span>
                <span className={`chip ${live ? '!text-volt' : ''}`}>{live ? '● live' : 'cached'}</span>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-2">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-4xl font-semibold tracking-tighter text-white">{s.value}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-10">
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">Languages</p>
                <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
                  {langs.map(([l, n]) => (
                    <span key={l} style={{ width: `${(n / totalLang) * 100}%`, background: langColor[l] || '#71717a' }} />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                  {langs.map(([l, n]) => (
                    <li key={l} className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span className="h-2 w-2 rounded-full" style={{ background: langColor[l] || '#71717a' }} />
                      {l} <span className="text-zinc-600">{Math.round((n / totalLang) * 100)}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-2">
            <Card className="h-full p-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-500">Contributions · last year</p>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-400 hover:text-volt">
                  View profile ↗
                </a>
              </div>
              <div className="mt-6 overflow-x-auto">
                <img
                  src={`https://ghchart.rshah.org/8b5cf6/${profile.githubUser}`}
                  alt={`GitHub contribution chart for ${profile.githubUser}`}
                  loading="lazy"
                  className="min-w-[640px] w-full opacity-90 [filter:invert(1)_hue-rotate(180deg)_brightness(0.9)]"
                />
              </div>
            </Card>
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repos.slice(0, 6).map((r, i) => (
            <Reveal key={r.name} delay={i * 0.05}>
              <Card
                as="a"
                href={`${profile.github}/${r.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="break-all font-mono text-sm text-white group-hover:text-volt">{r.name}</p>
                  <ArrowUpRight size={15} className="shrink-0 text-zinc-600 transition group-hover:text-volt" />
                </div>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-zinc-500">{describe(r)}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-zinc-500">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: langColor[r.language] || '#71717a' }} />
                      {r.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork size={12} /> {r.forks_count}</span>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
