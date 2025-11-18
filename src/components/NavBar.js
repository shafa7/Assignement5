import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav style={{ background: '#333', padding: '10px', display: 'flex', gap: '15px' }}>
      <Link to="/home" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/users" style={{ color: 'white', textDecoration: 'none' }}>Users</Link>
      {/* Link to the new Profile Search Page */}
      <Link to="/profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</Link> 
    </nav>
  );
};

export default NavBar;