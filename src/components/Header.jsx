import { useState } from 'react'
import logo from '../assets/logo.svg'

const NAV_LINKS = [
  { label: "Favourites", href: "/favourites" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-[#D8C9B2] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-15">
          <a href="/" aria-label="Stayfinder home" className="shrink-0">
            <img src={logo} alt="Stayfinder" className="h-8 w-auto sm:h-10" />
          </a>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-bold hover:bg-gray-100 hover:text-[#b9a68a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8C9B2] md:hidden"
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-6">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          <nav id="primary-navigation" className="hidden items-center gap-6 text-base md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-2 font-medium text-[#1C5C37] text-bold transition-colors hover:text-[#D8C9B2]"
              >
                {link.href === '/favourites' && (
                  <svg
                    aria-hidden="true"
                    className="size-6 shrink-0 text-[#1C5C37] transition-colors group-hover:text-[#D8C9B2]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                  </svg>
                )}
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <nav
          id="mobile-navigation"
          className={`${isMenuOpen ? 'grid' : 'hidden'} grid-cols-1 gap-1 border-t border-[#D8C9B2] py-3 md:hidden`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium text-bold hover:bg-[#F7F3EC] hover:text-[#D8C9B2]"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.href === '/favourites' && (
                <svg
                  aria-hidden="true"
                  className="size-6 shrink-0 text-[#1C5C37]  transition-colors group-hover:text-[#D8C9B2]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                </svg>
              )}
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header