import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate(); // Hook for navigation

  const handleGoToUsers = () => {
    navigate('/users'); // Navigate to the user page
  };

  return (
    <div>
      <h2>Welcome to the User Management App!</h2>
      <button onClick={handleGoToUsers} style={{ padding: '10px', marginTop: '20px' }}>
        View Users
      </button>
    </div>
  );
};

export default Home;