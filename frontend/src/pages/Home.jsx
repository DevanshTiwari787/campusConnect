import { useEffect, useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getClubs, joinClub, leaveClub, getAuth } from '../lib/api.js'
import ClubCard from '../components/ClubCard.jsx'

export default function Home() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState(null)
  const [clubs, setClubs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const { user } = getAuth()
    if (user) setUserId(user._id)
    ;(async () => {
      const { userId, clubs } = await getClubs()
      if (userId) setUserId(userId)
      setClubs(clubs)
    })()
  }, [])

  const handleToggle = async (club) => {
    setLoading(true)
    try {
      const { user } = getAuth()
      if (!user) {
        navigate('/signin')
        return
      }
      if (club.joined) {
        await leaveClub(club._id)
        setClubs((prev) => prev.map((c) => (
          c._id === club._id
            ? { ...c, joined: false, members: (c.members || []).filter((m) => String(m) !== String(userId)) }
            : c
        )))
      } else {
        await joinClub(club._id)
        setClubs((prev) => prev.map((c) => (
          c._id === club._id
            ? { ...c, joined: true, members: [...(c.members || []), userId] }
            : c
        )))
      }
    } finally {
      setLoading(false)
    }
  }

  const { user } = getAuth()
  const joinedCount = clubs.filter((c) => c.joined).length
  const totalMembers = clubs.reduce((sum, c) => sum + (c.members?.length || 0), 0)

  return (
    <div>
      <section className="hero">
        <div className="hero-inner">
          <h1>Campus Clubs & Events</h1>
          <p>Discover, join, and participate in the most exciting student communities on campus</p>
          {!user && (
            <Link to="/signup" className="btn">Get Started</Link>
          )}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <div className="stat-number">{clubs.length}</div>
          <div className="stat-label">Active Clubs</div>
        </div>
        <div className="stat">
          <div className="stat-number">{totalMembers}+</div>
          <div className="stat-label">Members</div>
        </div>
        <div className="stat">
          <div className="stat-number">{joinedCount}</div>
          <div className="stat-label">Your Clubs</div>
        </div>
      </section>

      <section className="section-header">
        <h2>Explore Clubs</h2>
        <p>Find the perfect community for your interests and passions</p>
      </section>

      <section className="grid">
        {clubs.map((club) => (
          <ClubCard key={club._id} club={club} onToggle={handleToggle} loading={loading} />
        ))}
      </section>
    </div>
  )
}
