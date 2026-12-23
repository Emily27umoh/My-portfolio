import { Link } from 'react-router-dom'
import { FiArrowUpRight, FiArrowRight, FiCode } from 'react-icons/fi'
import Reveal from './Reveal'
import { projects } from '../data/projects'

export default function FeaturedProjects() {
  // Home shows the first 3 projects
  const featured = projects.slice(0, 3)

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      {/* ----- Heading row ----- */}
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-sm font-semibold text-brand">
              My Projects
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-slate-900 md:text-3xl">
              My Latest Designs
            </h2>
            <p className="mt-1 text-slate-700">
              Here are some of the websites I've built for clients and personal projects.
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-brand bg-white px-6 py-2.5 text-sm font-semibold text-brand-dark transition duration-300 hover:bg-brand hover:text-white"
          >
            View All Projects
            <FiArrowRight
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>

      {/* ----- Cards ----- */}
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal key={project.id} delay={i * 150} className="h-full">
            <article className="group relative flex h-full overflow-hidden rounded-2xl border border-brand-light bg-linear-to-br from-white to-brand-light/60 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand/10">
              {/* image */}
              <div className="w-1/2 shrink-0 overflow-hidden bg-brand-light">
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  loading="lazy"
                  className="h-full min-h-47.5 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* little blue pointer between image and text */}
              <span
                className="absolute left-1/2 top-1/2 -translate-y-1/2 border-y-[9px] border-r-[9px] border-y-transparent border-r-brand"
                aria-hidden="true"
              />

              {/* text */}
              <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                <h3 className="text-lg font-extrabold text-slate-900">{project.title}</h3>
                <p className="mt-1 text-sm text-slate-700">{project.type}</p>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand underline-offset-4 hover:underline"
                >
                  Live Demo
                  <FiArrowUpRight aria-hidden="true" />
                </a>
                <a
                  href={project.code}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 underline-offset-4 hover:text-brand hover:underline"
                >
                  View Code
                  <FiCode aria-hidden="true" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}