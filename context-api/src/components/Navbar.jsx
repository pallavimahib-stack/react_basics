import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <h1>ThemeApp</h1>
          <span className="badge">Context API</span>
        </div>
        <ThemeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
