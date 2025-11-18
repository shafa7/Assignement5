import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Profile = () => {
  const { id } = useParams(); // useParams to read ID from URL
  const navigate = useNavigate();
  const { users } = useContext(UserContext);

  // Find the user based on the URL ID (Note: id from URL is a string)
  const user = users.find(u => u.id.toString() === id);

  const handleGoBack = () => {
    navigate('/users'); // Back to the user list
  };

  if (!user) {
    return (
      <div>
        <h2>User Not Found 😔</h2>
        <p>No user registered with ID: {id}</p>
        <button onClick={handleGoBack}>Go Back to Users</button>
      </div>
    );
  }

  return (
    <div>
      <h2>User Profile</h2>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <button onClick={handleGoBack} style={{ marginTop: '20px' }}>Back to Users</button>
    </div>
  );
};

export default Profile;