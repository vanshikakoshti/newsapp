import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/business', label: 'Business' },
    { path: '/entertainment', label: 'Entertainment' },
    { path: '/health', label: 'Health' },
    { path: '/science', label: 'Science' },
    { path: '/sports', label: 'Sports' },
    { path: '/technology', label: 'Technology' },
  ];

  return (
    <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <NavLink className="navbar-brand" to="/">NewsMonkey</NavLink>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarSupportedContent" 
          aria-controls="navbarSupportedContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {navLinks.map(({ path, label }) => (
              <li className="nav-item" key={path}>
                <NavLink 
                  to={path} 
                  end={path === '/'} 
                  className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} 
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
