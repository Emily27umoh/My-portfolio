import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  const linkClass = ({ isActive }) =>
    `block px-5 py-3 font-medium transition-colors md:px-0 md:py-1.5 md:border-b-2 ${
      isActive
        ? 'text-brand md:border-brand'
        : 'text-slate-700 md:border-transparent hover:text-brand'
    }`

  return (
    <header
      className="sticky top-0 z-10 border-b border-brand-light bg-white/95 backdrop-blur"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={close} className="text-xl font-extrabold text-brand-dark">
          Emily Umoh
        </Link>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`absolute left-0 right-0 top-16 border-b border-brand-light bg-white py-2 shadow-lg md:static md:flex md:items-center md:gap-8 md:border-0 md:bg-transparent md:py-0 md:shadow-none ${
            open ? 'block' : 'hidden'
          }`}
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={close} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-full bg-brand px-5 py-2.5 font-semibold text-white transition-colors hover:bg-brand-dark md:inline-block"
          >
            Hire Me
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg text-brand-dark transition-colors hover:bg-brand-light focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="primary-navigation"
            onClick={() => setOpen(!open)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="size-6"
            >
              {open ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}