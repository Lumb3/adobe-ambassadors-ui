import { ArrowUpRight, BookOpen, LayoutTemplate, School } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'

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
        <a className="resource-card resource-peach" href="/resources?search=express">
          <div className="resource-icons" aria-hidden="true">
            <LayoutTemplate size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <span className="eyebrow">Design tools</span>
          <h3>Adobe Express</h3>
          <p>Make posters, presentations, and social graphics.</p>
        </a>
        <a className="resource-card resource-lilac" href="/resources?search=learn">
          <div className="resource-icons" aria-hidden="true">
            <BookOpen size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <span className="eyebrow">Tutorials</span>
          <h3>Adobe Learn</h3>
          <p>Follow tutorials for Adobe tools at your own pace.</p>
        </a>
        <a className="resource-card resource-green" href="/resources?search=commons">
          <div className="resource-icons" aria-hidden="true">
            <School size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <span className="eyebrow">Campus support</span>
          <h3>Adobe Creative Commons</h3>
          <p>Find creative spaces and support at the U.</p>
        </a>
      </div>
    </section>
  )
}
