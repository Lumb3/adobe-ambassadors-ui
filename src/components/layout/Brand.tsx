export default function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`brand${light ? ' brand-light' : ''}`}
      href="/"
      aria-label="Adobe Student Ambassadors — Home"
    >
      {/* Existing monogram from utah-creatives. */}
      <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M3 32 16 5h8l13 27H27L20 15l-4 10h6l3 7Z" fill="currentColor" />
      </svg>
      <span className="brand-words">
        <strong>Adobe Student Ambassadors</strong>
        <span>UNIVERSITY OF UTAH</span>
      </span>
    </a>
  )
}