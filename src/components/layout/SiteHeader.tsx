import { useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Brand from './Brand'

const navigation = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/community', label: 'Community' },
  { href: '/resources', label: 'Resources' },
  { href: '/about', label: 'About Us' },
]

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/'

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className="container header-inner">
        <Brand />

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div
          id="site-navigation"
          className={`header-navigation${isOpen ? ' is-open' : ''}`}
        >
          <nav aria-label="Main navigation">
            {navigation.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={href === currentPath ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            className="button button-primary"
            href="/apply"
            onClick={() => setIsOpen(false)}
          >
            Apply <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  )
}
