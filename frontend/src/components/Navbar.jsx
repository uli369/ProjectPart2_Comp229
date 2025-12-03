import { Link } from 'react-router-dom'

function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
      <h2>StudyTrack</h2>

      <div style={{ display: 'flex', gap: '15px' }}>
        <Link to="/">Home</Link>

        {!isLoggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <Link to="/profile">My Profile</Link>
            <button
              type="button"
              onClick={onLogout}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                color: 'blue',
                textDecoration: 'underline'
              }}
            >
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
