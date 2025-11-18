import React, { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const ProfileSearch = () => {
  const { users } = useContext(UserContext); // Get all users
  const navigate = useNavigate();
  const idRef = useRef(null); // useRef for input field
  const [message, setMessage] = useState(''); // State for "User Not Found" message

  const handleSearch = (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    const idToSearch = idRef.current.value.trim();

    if (!idToSearch) {
        setMessage('Please enter an ID.');
        return;
    }

    // Find the user (ID from input is string, context ID is number/string)
    const foundUser = users.find(u => u.id.toString() === idToSearch);

    if (foundUser) {
      // User found, navigate to the dynamic profile details page
      navigate(`/profile/${idToSearch}`);
    } else {
      // User not found, display message
      setMessage(`User with ID ${idToSearch} not found.`);
    }
    
    idRef.current.value = ''; // Clear the input
  };

  return (
    <div>
      <h2>Profile Search</h2>
      <p>Enter the User ID to view their details.</p>

      <form onSubmit={handleSearch} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter User ID (e.g., 101)"
          ref={idRef} 
          required
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button type="submit" style={{ padding: '8px 15px' }}>Search</button>
      </form>

      {/* Conditional Message Display */}
      {message && (
        <div style={{ color: message.includes('not found') ? 'red' : 'orange', fontWeight: 'bold' }}>
          {message}
        </div>
      )}
    </div>
  );
};

export default ProfileSearch;