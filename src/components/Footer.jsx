const NAV_LINKS = [
  { label: 'Favourites', href: '/favourites' },
]

const Footer = () => {
  return (
    <footer className="mt-4 border-t border-[#D8C9B2]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <a href="/" className="self-start text-lg font-bold text-[#1C5C37]">
          Stayfinder
        </a>

        <nav aria-label="Footer navigation" className="flex gap-5 text-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-2 font-medium text-[#1C5C37] text-bold transition-colors hover:text-[#D8C9B2]"
            >
              {link.href === '/favourites' && (
                <svg
                  aria-hidden="true"
                  className="size-5 shrink-0 text-[#1C5C37] transition-colors group-hover:text-[#D8C9B2]"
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
    </footer>
  )
}

export default Footer