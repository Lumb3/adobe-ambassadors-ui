import { ArrowUpRight } from 'lucide-react'
import './SectionHeading.css'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  description?: string
  href: string
  action: string
}

export default function SectionHeading({
  id, eyebrow, title, description, href, action,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow muted">{eyebrow}</span>
        <h2 id={id}>{title}</h2>
        {description && <p className="muted">{description}</p>}
      </div>
      <a className="text-link" href={href}>
        {action} <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </div>
  )
}
