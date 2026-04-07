import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = ({ onContactClick }) => {
  return (
    <header>
      <div className="container nav-container">
        <NavLink to="/" className="logo">Kothapally Shivani</NavLink>
        <nav className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>About</NavLink>
          <NavLink to="/skills" className={({ isActive }) => isActive ? "active" : ""}>Skills</NavLink>
          <NavLink to="/projects" className={({ isActive }) => isActive ? "active" : ""}>Projects</NavLink>
          <NavLink to="/education" className={({ isActive }) => isActive ? "active" : ""}>Education</NavLink>
          <button
            onClick={onContactClick}
            className="nav-link-btn"
            style={{
              background: 'none',
              border: 'none',
              font: 'inherit',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '500',
              color: 'var(--color-text-light)',
              padding: 0,
              marginLeft: '32px'
            }}
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
