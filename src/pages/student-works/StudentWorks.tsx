import { useEffect, useState } from 'react'
import getStudentWorks from '../../lib/student_works.data'
import type { StudentWork } from '../../lib/student_works.data'
import './student-works.css'

type StudentWorksState =
  | { status: 'loading' }
  | { status: 'success'; works: StudentWork[] }
  | { status: 'error' }

function StudentWorkImage({ work }: { work: StudentWork }) {
  const [image, setImage] = useState<'loading' | 'ready' | 'error'>('loading')

  return (
    <div className="student-work-image-wrap">
      {image === 'error' ? (
        <span className="student-work-image-error">Image could not be loaded.</span>
      ) : (
        <img
          className="student-work-image"
          data-ready={image === 'ready'}
          src={work.image_url}
          alt={work.title}
          loading="lazy"
          decoding="async"
          onLoad={() => setImage('ready')}
          onError={() => setImage('error')}
        />
      )}
    </div>
  )
}

export default function StudentWorks() {
  const [state, setState] = useState<StudentWorksState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    getStudentWorks()
      .then((works) => {
        if (active) setState({ status: 'success', works })
      })
      .catch((error: unknown) => {
        if (!active) return
        console.error('[Student works] Failed to load:', error)
        setState({ status: 'error' })
      })

    return () => {
      active = false
    }
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((previous) => previous + 1)
  }

  return (
    <section className="container student-works-page" aria-labelledby="student-works-title">
      <h1 id="student-works-title">Student Works</h1>
      <div aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className="student-works-grid">
            <div className="student-work-card">
              <div className="student-work-image-wrap" aria-hidden="true" />
              <p className="student-work-content student-works-loading muted" role="status">
                Loading student works…
              </p>
            </div>
          </div>
        )}
        {state.status === 'error' && (
          <div className="student-works-status" role="status">
            <p className="muted">We couldn’t load student works. Please try again.</p>
            <button className="button button-secondary" onClick={retry}>Try again</button>
          </div>
        )}
        {state.status === 'success' && state.works.length === 0 && (
          <p className="student-works-status muted" role="status">
            No student works have been shared yet. Check back soon.
          </p>
        )}
        {state.status === 'success' && state.works.length > 0 && (
          <div className="student-works-grid">
            {state.works.map((work) => (
              <article className="student-work-card" key={work.id}>
                <StudentWorkImage work={work} />
                <div className="student-work-content">
                  <h2>{work.title}</h2>
                  <p className="student-work-creator muted">By {work.creator_name}</p>
                  <p className="student-work-description">{work.description}</p>
                  {work.project_url && (
                    <a
                      className="text-link"
                      href={work.project_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
