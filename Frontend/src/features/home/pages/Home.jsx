import { Link } from 'react-router'

function Home() {
  return (
    <main className="page-shell">
      <h1>Resume AI</h1>
      <p>Your app was blank because `App.jsx` was rendering nothing.</p>
      <nav className="nav-links">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </main>
  )
}

export default Home
