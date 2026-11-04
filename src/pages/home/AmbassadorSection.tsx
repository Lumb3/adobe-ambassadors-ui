import { ArrowUpRight, Star } from 'lucide-react'

export default function AmbassadorSection() {
  return (
    <section className="ambassador-section" aria-labelledby="ambassador-title">
      <div className="container ambassador-inner">
        <div className="ambassador-art" aria-hidden="true">
          <span className="eyebrow">Student ambassador roles</span>
          <span className="ambassador-type">PLAN.<br />TEACH.<br /><i>lead.</i></span>
          <Star className="ambassador-star" size={85} strokeWidth={1.2} />
          <span className="ambassador-caption">Help run creative activities on campus. ↗</span>
        </div>
        <div className="ambassador-copy">
          <span className="eyebrow muted">Help run the program</span>
          <h2 id="ambassador-title">Become a student ambassador.</h2>
          <p className="muted">
            Help plan workshops, share Adobe resources, and support student projects.
            Read about the role and apply if you’d like to help.
          </p>
          <a className="button button-primary" href="/apply">
            See the role and apply <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="ambassador-note muted">You can attend events without becoming an ambassador.</p>
        </div>
      </div>
    </section>
  )
}
