import { Link } from 'react-router-dom'
import Reveal from './Reveal'

// Change this line to swap the laptop image
const LAPTOP_IMAGE = '/images/laptop.png'

// Edit your details here
const details = [
  {
    text: 'B.Sc (In View) – NOUN',
    icon: (
      <>
        <path d="M22 10 12 5 2 10l10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
      </>
    ),
  },
  {
    text: 'Experience: 1+ Years (Projects)',
    icon: <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />,
  },
  {
    text: 'Lagos, Nigeria',
    icon: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
  },
  {
    text: 'emilyumoh@gmail.com',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
  },
]

export default function AboutPreview() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <Reveal>
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-brand-light bg-gradient-to-r from-white to-brand-light/60 p-6 shadow-sm md:grid-cols-[1fr_1.2fr_1fr] md:gap-0 md:p-0">
          {/* ----- Laptop ----- */}
          <div className="relative flex h-56 items-center justify-center md:h-full md:min-h-[200px]">
            <div className="absolute bottom-4 left-4 top-4 w-3/4 rounded-[55%_45%_50%_50%/50%_55%_45%_50%] bg-gradient-to-br from-blue-500 to-brand md:left-6" />
            <img
              src={LAPTOP_IMAGE}
              alt="Laptop showing code"
              className="relative z-10 h-full max-h-52 w-auto object-contain transition-transform duration-500 hover:scale-105"
            />
          </div>

          {/* ----- Text ----- */}
          <div className="md:px-6 md:py-8">
            <span className="inline-block rounded-full bg-blue-100 px-3.5 py-1 text-sm font-semibold text-brand">
              About Me
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900 md:text-3xl">
              Turning Ideas into <br className="hidden md:block" />
              Digital Reality
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-slate-700">
              I'm a frontend developer focused on creating fast, responsive and
              visually appealing websites. I love clean code, great design and
              solving problems.
            </p>
          </div>

          {/* ----- Details ----- */}
          <div className="border-t border-brand-light pt-6 md:border-l md:border-t-0 md:px-8 md:py-8">
            <ul className="space-y-3">
              {details.map((item) => (
                <li key={item.text} className="flex items-center gap-3 text-slate-800">
                  <svg
                    className="h-5 w-5 shrink-0 text-brand"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                  <span className="text-sm md:text-base">{item.text}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/about"
              className="group mt-5 inline-flex items-center gap-2 rounded-full border-2 border-brand px-6 py-2 text-sm font-semibold text-brand-dark transition duration-300 hover:bg-brand hover:text-white"
            >
              Learn More
              <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}