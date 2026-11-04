import { ArrowUpRight, BookOpen, LayoutTemplate, School } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import { resourcePreviews } from './home.data'

const icons = { express: LayoutTemplate, learn: BookOpen, commons: School }

export default function ResourcesSection() {
  return (
    <section className="container home-section" aria-labelledby="resources-title">
      <SectionHeading
        id="resources-title"
        eyebrow="Tools and learning"
        title="Adobe tools and campus resources"
        href="/resources"
        action="Browse all resources"
      />
      <div className="resources-grid">
        {resourcePreviews.map((resource) => {
          const Icon = icons[resource.id]
          return (
            <a className={`resource-card resource-${resource.theme}`} href={resource.href} key={resource.id}>
              <div className="resource-icons" aria-hidden="true">
                <Icon size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
              </div>
              <span className="eyebrow">{resource.tag}</span>
              <h3>{resource.title}</h3>
              <p>{resource.description}</p>
            </a>
          )
        })}
      </div>
    </section>
  )
}
