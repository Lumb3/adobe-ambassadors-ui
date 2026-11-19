import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="container home-hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="hero-eyebrow eyebrow">
          <span aria-hidden="true" />
          University of Utah
        </p>
        <h1 id="hero-title">
          Learn Adobe.
          <br />
          <span>Create together.</span>
        </h1>
        <p className="hero-subtitle">Adobe Student Ambassadors at the U.</p>
        <p className="hero-description muted">
          We run Adobe workshops, share learning resources, and help students
          work on creative projects together.
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="/events">
            Find a workshop <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="/about">
            What we do <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-welcome">
          <p>
            Open to all majors. <strong>Beginners welcome.</strong>
          </p>
        </div>
      </div>
      <figure className="hero-workshop">
        <img
          src="/images/event_image.png"
          alt="Adobe Student Ambassadors’ campus table with design projects and giveaways"
          width={2048}
          height={1536}
          fetchPriority="high"
        />
        <figcaption>
          <strong>Bringing Adobe to Campus</strong>
          <span>Sharing creative opportunities with students at the U.</span>
        </figcaption>
      </figure>
    </section>
  );
}
