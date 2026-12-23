import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-16 bg-footer py-7 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5">
        <div>
          <strong>Emily Umoh</strong>
          <p className="text-sm opacity-80">Frontend Developer</p>
        </div>
        <nav className="flex gap-5">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>
        <p className="text-sm opacity-80">© 2026 Emily Umoh. All rights reserved.</p>
      </div>
    </footer>
  )
}