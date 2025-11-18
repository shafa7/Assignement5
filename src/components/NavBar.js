import React from 'react';
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav style={{ background: '#333', padding: '10px', display: 'flex', gap: '15px' }}>
      <Link to="/home" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/users" style={{ color: 'white', textDecoration: 'none' }}>Users</Link>
      {/* Profile link is generic here, actual view is via UserList */}
      <span style={{ color: '#aaa' }}>Profile</span>
    </nav>
  );
};

export default NavBar;