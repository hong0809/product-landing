import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="28" height="28">
              <rect width="64" height="64" rx="14" fill="#2F4A34" />
              <path d="M18 46C18 30 30 18 46 18C46 34 34 46 18 46Z" fill="#8FB56A" />
              <path
                d="M18 46C22 38 30 30 40 24"
                stroke="#2F4A34"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
          TerraBar
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Home
          </NavLink>
          <NavLink to="/nutrition" className={({ isActive }) => (isActive ? 'active' : '')}>
            Nutrition
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'active' : '')}>
            About Us
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
