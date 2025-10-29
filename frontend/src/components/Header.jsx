import { Link, useNavigate } from 'react-router-dom'
import { getAuth, signOut } from '../lib/api'

export default function Header() {
  const navigate = useNavigate()
  const { user } = getAuth()
  const onLogout = () => {
    signOut()
    navigate('/signin')
  }
  return (
    <header className="header">
      <div className="header-inner">
  <Link to="/" className="logo">CampusConnect</Link>
        <nav className="nav">
          {!user ? (
            <>
              <Link to="/signin">Sign In</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          ) : (
            <>
              <span className="muted">Hi, {user.name.split(' ')[0]}</span>
              <button className="btn ghost" onClick={onLogout}>Sign Out</button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
