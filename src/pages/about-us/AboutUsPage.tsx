import { useEffect, useState } from 'react'
import getBoardMembers from '../../lib/board_members.data'
import type { BoardMember } from '../../lib/board_members.data'
import './about-us.css'

type BoardMembersState =
  | { status: 'loading' }
  | { status: 'success'; members: BoardMember[] }
  | { status: 'error' }

function BoardMemberCard({ member }: { member: BoardMember }) {
  const [photo, setPhoto] = useState<'loading' | 'ready' | 'error'>('loading')
  
  return (
    <figure className="board-member">
      <div className="board-member-portrait">
        {photo === 'error' ? (
          <span className="board-member-photo-error">Photo could not be loaded.</span>
        ) : (
          <img
            className="board-member-photo"
            data-ready={photo === 'ready'}
            src={member.photo_url}
            alt={member.name}
            width={240}
            height={240}
            decoding="async"
            onLoad={() => setPhoto('ready')}
            onError={() => setPhoto('error')}
          />
        )}
      </div>
      <figcaption>{member.name}</figcaption>
    </figure>
  )
}

export default function AboutUsPage() {
  const [state, setState] = useState<BoardMembersState>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    getBoardMembers(controller.signal)
      .then((members) => {
        if (!controller.signal.aborted) setState({ status: 'success', members })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error('[Board members] Failed to load:', error)
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [])

  return (
    <section className="container about-page" aria-labelledby="about-us-title">
      <h1 id="about-us-title">About Us</h1>
      <h2>Meet the board</h2>
      <div aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className="board-members-grid">
            <div className="board-member">
              <div className="board-member-portrait" aria-hidden="true" />
              <p className="board-loading muted" role="status">Loading board members…</p>
            </div>
          </div>
        )}
        {state.status === 'error' && (
          <p className="board-status muted" role="alert">We couldn’t load board members. Please refresh to try again.</p>
        )}
        {state.status === 'success' && state.members.length === 0 && (
          <p className="board-status muted" role="status">No board members have been added yet.</p>
        )}
        {state.status === 'success' && state.members.length > 0 && (
          <div className="board-members-grid">
            {state.members.map((member) => <BoardMemberCard key={member.id} member={member} />)}
          </div>
        )}
      </div>
    </section>
  )
}
