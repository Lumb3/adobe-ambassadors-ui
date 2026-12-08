import { useState } from 'react'
import { Arrow, Dialog } from './components.jsx'
import { links, projects, updates } from './siteData.js'

const homeLimit = 5
const archivePageSize = 12

function ProjectEntry({ project, lead = false }) {
  return (
    <li className={`project-entry${lead ? ' project-entry--lead' : ''}`} data-portrait={project.height > project.width ? '' : undefined}>
      <article>
        <figure className="project-photo">
          {project.video ? (
            <video controls playsInline preload="none" src={project.video} poster={project.image} width={project.width} height={project.height} aria-label={project.title}>
              {project.captions && <track kind="captions" src={project.captions} srcLang="en" label="English" />}
              <a href={project.video}>Open video</a>
            </video>
          ) : (
            <a className="project-artwork" href={project.image} target="_blank" rel="noreferrer" aria-label={`Open full-size artwork for ${project.title} in a new tab`}>
              <img
                src={project.image}
                srcSet={project.srcSet}
                sizes={project.srcSet ? `(max-width: 620px) 90vw, ${lead ? '56vw' : '(max-width: 880px) 43vw, 24vw'}` : undefined}
                alt={project.alt}
                data-source={project.source}
                data-subject={project.title}
                loading="lazy"
                decoding="async"
                width={project.width}
                height={project.height}
              />
              <span className="project-view"><Arrow external /></span>
            </a>
          )}
        </figure>
        <div className="project-info">
          {lead && project.featured && <p className="project-featured">Featured project</p>}
          <p className="detail-label">{project.medium}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      </article>
    </li>
  )
}

function ProjectArchive({ collection, onClose }) {
  const [page, setPage] = useState(0)
  const first = page * archivePageSize
  const end = Math.min(first + archivePageSize, collection.length)

  function movePage(event, nextPage) {
    setPage(nextPage)
    event.currentTarget.closest('dialog').scrollTop = 0
  }

  return (
    <Dialog title="All projects" className="project-archive" onClose={onClose}>
      <div className="archive-pagination">
        <p role="status">Projects {first + 1}–{end} of {collection.length}</p>
        {collection.length > archivePageSize && (
          <div>
            <button type="button" disabled={page === 0} onClick={(event) => movePage(event, page - 1)}>Previous</button>
            <button type="button" disabled={end === collection.length} onClick={(event) => movePage(event, page + 1)}>Next</button>
          </div>
        )}
      </div>
      <ul className="project-gallery" role="list" aria-label="Project archive">
        {collection.slice(first, end).map((project) => <ProjectEntry key={project.id} project={project} />)}
      </ul>
    </Dialog>
  )
}

export default function Community() {
  const [dialog, setDialog] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const featuredProject = projects.find((project) => project.featured)
  const collection = featuredProject ? [featuredProject, ...projects.filter((project) => project !== featuredProject)] : projects
  const preview = collection.slice(0, homeLimit)

  function startSubmission() {
    setSubmitted(false)
    setDialog('submit')
  }

  function closeDialog() {
    setDialog(null)
  }

  return (
    <section id="community" className="section community" aria-labelledby="community-title">
      <div className="wrap">
        <div className="section-heading exhibition-heading">
          <div>
            <h2 id="community-title">Our community</h2>
            <p>Student work from first drafts to finished pieces.</p>
          </div>
          <button className="button button--yellow" type="button" onClick={startSubmission}>Submit a project <Arrow /></button>
        </div>
        {preview.length ? (
          <ul className="project-gallery" role="list" aria-label="Creative projects">
            {preview.map((project, index) => (
              <ProjectEntry key={project.id} project={project} lead={index === 0 && preview.length % 2 === 1} />
            ))}
          </ul>
        ) : <p className="exhibition-empty">No projects are on display yet. Share yours to start the gallery.</p>}
        {collection.length > homeLimit && (
          <div className="exhibition-archive">
            <button type="button" className="button button--yellow" onClick={() => setDialog('archive')}>View all {collection.length} projects <Arrow /></button>
          </div>
        )}
        <div className="studio-notes">
          <h3>Studio notes</h3>
          <ul role="list">
            {updates.map((update) => <li key={update.title}><h4>{update.title}</h4><p>{update.description}</p></li>)}
          </ul>
        </div>
      </div>
      {dialog === 'archive' && <ProjectArchive collection={collection} onClose={closeDialog} />}
      {dialog === 'submit' && (
        <Dialog title="Submit a project" onClose={closeDialog}>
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
