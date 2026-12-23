import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import AboutPreview from '../components/AboutPreview'
import Skills from '../components/Skills'
import FeaturedProjects from '..components/FeaturedProjects'

// Change these two lines to update your photo and GitHub link
const PROFILE_IMAGE = '/images/Emily.png'
const GITHUB_URL = 'https://github.com/YOUR-USERNAME'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  // Scroll effect: the blob and photo drift slightly as you scroll
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-linear-to-br from-white via-brand-light to-blue-100">
            {/* soft background shapes */}
            <div className="absolute -left-24 top-10 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
            <div className="absolute left-1/3 top-0 h-80 w-md rounded-[50%] bg-white/60 blur-2xl" />

        <div className="relative mx-auto grid max-w-6xl px-5 md:min-h-140 md:grid-cols-2 md:gap-4">
            {/* ----- Text ----- */}
            <div className="py-12 md:self-center md:py-20">
                <span
                className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-brand-light px-3.5 py-1.5 text-sm font-semibold text-brand"
                >
                <span className="h-2 w-2 rounded-full bg-brand" />
                Frontend Developer
                </span>

                <h1
                className="mt-5 animate-fade-up text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-5xl"
                style={{ animationDelay: '150ms' }}
                >
                Hi, I'm Emily Umoh{' '}
                </h1>

                <h2
                className="mt-4 animate-fade-up text-2xl font-bold leading-snug text-slate-900 sm:text-3xl lg:text-4xl"
                style={{ animationDelay: '300ms' }}
                >
                I build <span className="text-brand">modern, responsive</span> and
                user-friendly websites.
                </h2>

                <p
                className="mt-5 max-w-md animate-fade-up text-base leading-relaxed text-slate-700"
                style={{ animationDelay: '450ms' }}
                >
                A passionate Frontend Developer with strong skills in HTML, CSS,
                JavaScript and modern frameworks, Tailwindcss and React. I turn ideas into beautiful web
                experiences.
                </p>

                <div
                className="mt-8 flex animate-fade-up flex-wrap gap-4"
                style={{ animationDelay: '600ms' }}
                >
                <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/30 transition duration-300 hover:-translate-y-1 hover:bg-brand-dark"
                >
                    View My Work
                    <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true"
                    >
                    <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </Link>

                <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-brand bg-white/70 px-7 py-3 font-semibold text-brand-dark transition duration-300 hover:-translate-y-1 hover:bg-white"
                >
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                    </svg>
                    Visit My GitHub
                </a>
                </div>
            </div>

            {/* ----- Photo ----- */}
            <div className="relative flex items-end justify-center pt-5 md:justify-end md:self-end">
                {/* blue blob sits behind her, starting below the top of her head */}
                <div
                    className="absolute inset-x-6 bottom-0 top-[22%]"
                    style={{ transform: `translateY(${scrollY * 0.08}px)` }}
                >
                    <div className="h-full w-full animate-pop pb-10 rounded-[58%_42%_8%_8%/45%_55%_0%_0%] bg-linear-to-br from-blue- to-brand" />
                </div>

                {/* sparkle lines */}
                

                {/* your photo: height follows the image, so nothing is cropped */}
                <img
                    src={PROFILE_IMAGE}
                    alt="Emily Umoh, Frontend Developer"
                    className="relative z-10 block h-auto max-h-165 w-full max-w-lg animate-slide-in object-contain object-bottom"
                    style={{ animationDelay: '300ms' }}
                />
            </div>
            </div>
      </section>

      {/* ---------- TEMPORARY: to test the scroll reveal ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
            <h2 className="text-3xl font-bold">Scroll effect test</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n, i) => (
                <Reveal key={n} delay={i * 150}>
                <div className="rounded-2xl border border-brand-light bg-white p-8 shadow-sm">
                    Card {n}
                </div>
                </Reveal>
            ))}
            </div>
      </section>
      
      <AboutPreview />
      <Skills />
      <FeaturedProjects />
    </>
  )
}