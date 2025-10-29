import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getClub, joinClub, leaveClub, getAuth } from '../lib/api.js'

export default function ClubDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [userId, setUserId] = useState(null)
  const [club, setClub] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mutating, setMutating] = useState(false)

  useEffect(() => {
    const { user } = getAuth()
    if (user) setUserId(user._id)
    ;(async () => {
      const { userId, club } = await getClub(id)
      if (userId) setUserId(userId)
      setClub(club)
      setLoading(false)
    })()
  }, [id])

  const toggleJoin = async () => {
    if (!club) return
    setMutating(true)
    try {
      const { user } = getAuth()
      if (!user) {
        navigate('/signin')
        return
      }
      if (club.joined) {
        await leaveClub(club._id)
        setClub((c) => ({ ...c, joined: false, members: (c.members||[]).filter((m) => String(m) !== String(userId)) }))
      } else {
        await joinClub(club._id)
        setClub((c) => ({ ...c, joined: true, members: [...(c.members||[]), userId] }))
      }
    } finally {
      setMutating(false)
    }
  }

  if (loading) return <div className="container"><p className="muted">Loading club...</p></div>
  if (!club) return <div className="container"><p>Club not found</p></div>

  return (
    <div className="container narrow">
      <button className="btn ghost" onClick={() => navigate(-1)} style={{ marginBottom: 24 }}>
        ← Back
      </button>

      <div className="detail-hero">
        <img className="detail-cover" src={club.coverImage} alt={club.name} />
        <h1 className="detail-title">{club.name}</h1>
        <p className="detail-tagline">{club.tagline}</p>
        <div className="detail-actions">
          <span className="pill">{club.members?.length || 0} Members</span>
          <button 
            className={`btn ${club.joined ? 'btn-leave' : 'btn-join'}`}
            disabled={mutating} 
            onClick={toggleJoin}
          >
            {club.joined ? 'Leave Club' : 'Join Club'}
          </button>
        </div>
      </div>

      {club.about && (
        <section className="section">
          <h2>About This Club</h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--gray-700)' }}>{club.about}</p>
        </section>
      )}

      <section className="section">
        <h2>Upcoming Events</h2>
        <div className="grid">
          {(club.upcomingWork || []).length === 0 && <p className="muted">No upcoming events scheduled</p>}
          {(club.upcomingWork || []).map((w, idx) => (
            <article key={idx} className="card">
              {w.imageUrl && <div className="card-media"><img src={w.imageUrl} alt={w.title} /></div>}
              <div className="card-body">
                <h3 className="card-title">{w.title}</h3>
                <p className="muted" style={{ marginBottom: 12 }}>{new Date(w.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                <p>{w.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Past Events</h2>
        <div className="grid">
          {(club.pastWork || []).length === 0 && <p className="muted">No past events</p>}
          {(club.pastWork || []).map((w, idx) => (
            <article key={idx} className="card">
              {w.imageUrl && <div className="card-media"><img src={w.imageUrl} alt={w.title} /></div>}
              <div className="card-body">
                <h3 className="card-title">{w.title}</h3>
                <p className="muted" style={{ marginBottom: 12 }}>{new Date(w.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                <p>{w.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
