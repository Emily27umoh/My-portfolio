import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaGithub } from 'react-icons/fa'
import { SiTailwindcss } from 'react-icons/si'
import Reveal from './Reveal'

// Add, remove or reorder skills here
const skills = [
  { name: 'HTML', Icon: FaHtml5, color: '#e44d26' },
  { name: 'CSS', Icon: FaCss3Alt, color: '#264de4' },
  { name: 'JavaScript', Icon: FaJs, color: '#f7df1e' },
  { name: 'React', Icon: FaReact, color: '#22b8e6' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#38bdf8' },
  { name: 'Bootstrap', Icon: FaBootstrap, color: '#7952b3' },
  { name: 'Git', Icon: FaGitAlt, color: '#f05133' },
  { name: 'GitHub', Icon: FaGithub, color: '#111827' },
]

export default function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <Reveal>
        <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-sm font-semibold text-brand">
          My Skills
        </span>
        <h2 className="mt-3 text-2xl font-extrabold text-slate-900 md:text-3xl">
          Technologies I Work With
        </h2>
        <p className="mt-1 text-slate-700">
          I use modern tools and technologies to build scalable and beautiful web
          applications.
        </p>
      </Reveal>

      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {skills.map(({ name, Icon, color }, i) => (
          <li key={name}>
            <Reveal delay={i * 80} className="h-full">
              <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-brand-light bg-white/80 px-2 py-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
                <Icon
                  className="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
                  style={{ color }}
                  aria-hidden="true"
                />
                <span className="text-sm font-semibold text-slate-900">{name}</span>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}