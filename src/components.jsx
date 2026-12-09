export function Arrow({ external = false, className = '' }) {
  return <span className={`arrow ${className}`} aria-hidden="true">{external ? '↗' : '→'}</span>
}

export function ActionLink({ href, children, external = false, onClick }) {
  return (
    <a className="button btn" href={href} onClick={onClick}>
      {children}<Arrow external={external} />
    </a>
  )
}

export function Brand({ footer = false, href = '#home', onClick }) {
  return (
    <a className={`brand${footer ? ' brand--footer' : ''}`} href={href} aria-label="Adobe Student Ambassadors home" onClick={onClick}>
      <img className="brand-mark" src="/images/ambassadors-icon.png?v=5" alt="" width="128" height="128" loading={footer ? 'lazy' : undefined} />
      <span className="brand-text">Adobe Student<br />Ambassadors<span className="brand-school">University of Utah</span></span>
    </a>
  )
}
