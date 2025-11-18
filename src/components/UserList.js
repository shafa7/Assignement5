import React, { useContext, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const UserList = () => {
  const { users, dispatch } = useContext(UserContext); // useContext for data and dispatch
  const navigate = useNavigate();

  // useRef hooks to access input fields
  const nameRef = useRef(null);
  const ageRef = useRef(null);

  // useMemo to display total number of users
  const totalUsers = useMemo(() => {
    console.log('Calculating total users...'); // Check memoization effect
    return users.length;
  }, [users.length]);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const age = parseInt(ageRef.current.value);

    if (name && age) {
      dispatch({ type: 'ADD_USER', payload: { name, age } });
      // Clear inputs using useRef
      nameRef.current.value = '';
      ageRef.current.value = '';
    }
  };

  const handleRemoveUser = (id) => {
    dispatch({ type: 'REMOVE_USER', payload: { id } });
  };

  const handleViewProfile = (id) => {
    navigate(`/profile/${id}`);
  };

  return (
    <div>
      <h3>Registered Users ({totalUsers})</h3>

      {/* User List */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map(user => (
          <li key={user.id} style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {user.name} (Age: {user.age})
            <div>
              <button onClick={() => handleViewProfile(user.id)} style={{ marginRight: '10px' }}>View Profile</button>
              <button onClick={() => handleRemoveUser(user.id)}>Remove User</button>
            </div>
          </li>
        ))}
      </ul>

      {/* Add New User Form */}
      <hr />
      <h4>Add New User</h4>
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Name"
          ref={nameRef} // useRef
          required
          style={{ marginRight: '10px' }}
        />
        <input
          type="number"
          placeholder="Age"
          ref={ageRef} // useRef
          required
          style={{ marginRight: '10px' }}
        />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
};

export default UserList;