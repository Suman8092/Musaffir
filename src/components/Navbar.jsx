import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, MapPin } from 'lucide-react'
import Logo from "../assets/log.png";


export default function MusaffirhoonSexyNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Packages', path: '/packages' },
    { name: 'Portfolio', path: '/projects' },
    { name: 'Location', path: '/locations' },
  ]

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed w-full z-50 top-0 left-0 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-md bg-white/30 shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
           <Link to="/" className="flex items-center no-underline">
      <img
  src={Logo}
  alt="Musaffirhoon Logo"
  className="w-40 h-auto object-contain transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]"
/>

    </Link>

          {/* Center Nav */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            <ul className="flex items-center gap-6">
              {links.map((l) => {
                const active = pathname === l.path
                return (
                  <li key={l.path} className="relative">
                    <Link
                      to={l.path}
                      className={`px-2 py-1 text-sm font-medium transition-colors ${
                        active ? 'text-amber-400' : 'text-gray-100/90 hover:text-white'
                      }`}
                    >
                      {l.name}
                    </Link>

                    {/* animated underline */}
                    <span
                      className={`absolute left-0 -bottom-1 h-0.5 bg-amber-400 transition-all duration-300 ${
                        active ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Right CTAs */}
          <div className="flex items-center gap-3">
            <Link
              to="/book"
              className="hidden md:inline-flex items-center gap-3 bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold px-4 py-2 rounded-full shadow-lg transform transition hover:scale-[1.03]"
            >
              Book Now
            </Link>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 border border-white/20 text-white/90 px-3 py-2 rounded-full hover:bg-white/6 transition"
            >
              <Phone className="w-4 h-4" />
              Contact
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="ml-1 inline-flex items-center justify-center p-2 rounded-md bg-white/6 hover:bg-white/10 lg:hidden"
            >
              {open ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile slide-over menu */}
      <div
        className={`lg:hidden fixed inset-x-4 top-20 z-50 transform-gpu transition-all duration-400 ${
          open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="rounded-2xl bg-gradient-to-br from-gray-900/80 to-black/70 border border-white/10 shadow-2xl backdrop-blur p-4">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.path}
                to={l.path}
                onClick={() => setOpen(false)}
                className={`block px-4 py-3 rounded-md text-white/90 text-base font-medium hover:bg-white/5 transition ${
                  pathname === l.path ? 'bg-white/5 text-amber-300' : ''
                }`}
              >
                {l.name}
              </Link>
            ))}

            <div className="mt-2 flex flex-col gap-2">
              <Link
                to="/book"
                onClick={() => setOpen(false)}
                className="w-full text-center px-4 py-3 bg-gradient-to-br from-amber-400 to-rose-500 text-black font-semibold rounded-full shadow"
              >
                Book Now
              </Link>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 border border-white/10 text-white/90 px-4 py-3 rounded-full"
              >
                <Phone className="w-4 h-4" />
                Contact
              </Link>
            </div>

            <div className="mt-4 border-t border-white/6 pt-3 flex items-center justify-between text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>New Delhi</span>
              </div>
              <div>© {new Date().getFullYear()} Musaffirhoon</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
