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
    `block px-5 py-3 font-medium md:px-0 md:py-1.5 md:border-b-2 ${
      isActive
        ? 'text-brand md:border-brand'
        : 'text-slate-700 md:border-transparent hover:text-brand'
    }`

  return (
    <header className="sticky top-0 z-10 border-b border-brand-light bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" onClick={close} className="text-xl font-extrabold text-brand-dark">
          Emily Umoh
        </Link>

        <nav
          className={`absolute left-0 right-0 top-16 border-b border-brand-light bg-white md:static md:flex md:gap-8 md:border-0 ${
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
            className="hidden rounded-full bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark md:inline-block"
          >
            Hire Me
          </Link>
          <button
            className="text-2xl md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  )
}