import { useEffect, useRef } from 'react'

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

export function Dialog({ title, children, onClose, className = '' }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  return (
    <dialog ref={dialog} className={`dialog ${className}`} aria-labelledby="dialog-title" onClose={onClose}>
      <div className="dialog-heading">
        <h2 id="dialog-title">{title}</h2>
        <button className="close-button" aria-label="Close dialog" onClick={() => dialog.current.close()} type="button">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {children}
    </dialog>
  )
}
