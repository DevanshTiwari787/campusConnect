import { Link } from 'react-router-dom'

export default function ClubCard({ club, onToggle, loading }) {
  return (
    <div className="card">
      <div className="card-media">
        <img src={club.coverImage} alt={club.name} />
      </div>
      <div className="card-body">
        <div className="card-title-row">
          <h3 className="card-title">{club.name}</h3>
          <span className="pill">{club.members?.length || 0}</span>
        </div>
        <p className="card-tagline">{club.tagline}</p>
        <div className="card-actions">
          <Link className="btn ghost" to={`/clubs/${club._id}`}>View Details</Link>
          <button 
            className={`btn ${club.joined ? 'btn-leave' : 'btn-join'}`}
            onClick={() => onToggle(club)} 
            disabled={loading}
          >
            {club.joined ? 'Leave' : 'Join'}
          </button>
        </div>
      </div>
    </div>
  )
}
