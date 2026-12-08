import { useState } from 'react'
import { Arrow, Dialog } from './components.jsx'
import { links, project, updates } from './siteData.js'

export default function Community() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function startSubmission() {
    setSubmitted(false)
    setOpen(true)
  }

  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 id="community-title">Our community</h2>
            <p>Student work, works in progress, and what we’re making together.</p>
          </div>
          <button className="button button--secondary" type="button" onClick={startSubmission}>Submit a project <Arrow /></button>
        </div>
        <article className="project-feature">
          <div className="project-copy">
            <p className="detail-label">Sample showcase · {project.medium}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
          <figure className="project-photo">
            <img src={project.image} srcSet={`/images/wasatch-zine-small.jpg 768w, ${project.image} 1280w`} sizes="(max-width: 780px) 95vw, 55vw" alt={project.alt} data-source="generated" data-subject="student zine concept" loading="lazy" decoding="async" width="1280" height="853" />
          </figure>
        </article>
        <div className="updates">
          <h3>Community updates</h3>
          <ul>
            {updates.map((update) => <li key={update.title}><h4>{update.title}</h4><p>{update.description}</p></li>)}
          </ul>
        </div>
      </div>
      {open && (
        <Dialog title="Submit a project" onClose={() => setOpen(false)}>
          {submitted ? (
            <div role="status">
              <p className="notice">Preview complete. Use the promotion form to send your project to the team.</p>
              <a className="text-link" href={links.promotion}>Open promotion form <Arrow external /></a>
            </div>
          ) : (
            <form className="project-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
              <p>This preview lets you try the project submission flow.</p>
              <label>Project name <input name="title" required maxLength={100} /></label>
              <label>Link to the project <input name="url" type="url" required /></label>
              <label>Short description <textarea name="description" rows="3" required maxLength={600} /></label>
              <button className="button" type="submit">Preview submission <Arrow /></button>
            </form>
          )}
        </Dialog>
      )}
    </section>
  )
}
