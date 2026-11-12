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
        <a
          className="resource-card resource-peach"
          href="https://www.adobe.com/express/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Artwork from the Adobe Express homepage. */}
          <img
            className="resource-image"
            src="/images/adobe-express.webp"
            alt=""
            width="702"
            height="396"
            loading="lazy"
            decoding="async"
          />
          <div className="resource-icons" aria-hidden="true">
            <LayoutTemplate size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <div className="resource-content">
            <span className="eyebrow">Design tools</span>
            <h3>Adobe Express</h3>
            <p>Make posters, presentations, and social graphics.</p>
          </div>
        </a>
        <a
          className="resource-card resource-lilac"
          href="https://www.adobe.com/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Graphic design learning-path artwork from Adobe Learn. */}
          <img
            className="resource-image"
            src="/images/adobe-learn.jpg"
            alt=""
            width="1920"
            height="960"
            loading="lazy"
            decoding="async"
          />
          <div className="resource-icons" aria-hidden="true">
            <BookOpen size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <div className="resource-content">
            <span className="eyebrow">Tutorials</span>
            <h3>Adobe Learn</h3>
            <p>Follow tutorials for Adobe tools at your own pace.</p>
          </div>
        </a>
        <a
          className="resource-card resource-green"
          href="https://digitallearning.utah.edu/adobe/index.php"
          target="_blank"
          rel="noopener noreferrer"
        >
          {/* Kahlert Village entrance photo from the university's Creative Commons page. */}
          <img
            className="resource-image"
            src="/images/adobe-creative-commons.jpg"
            alt=""
            width="1000"
            height="667"
            loading="lazy"
            decoding="async"
          />
          <div className="resource-icons" aria-hidden="true">
            <School size={30} strokeWidth={1.75} /><ArrowUpRight size={22} />
          </div>
          <div className="resource-content">
            <span className="eyebrow">Campus support</span>
            <h3>Adobe Creative Commons</h3>
            <p>Find creative spaces and support at the U.</p>
          </div>
        </a>
      </div>
    </section>
  )
}
