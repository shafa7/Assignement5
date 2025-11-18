import React, { useContext, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const UserList = () => {
  const { users, dispatch } = useContext(UserContext);
  const navigate = useNavigate();

  const nameRef = useRef(null);
  const ageRef = useRef(null);

  const totalUsers = useMemo(() => {
    return users.length;
  }, [users.length]);

  const handleAddUser = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const age = parseInt(ageRef.current.value);

    if (name && age) {
      dispatch({ type: 'ADD_USER', payload: { name, age } });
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

      {/* User List in Tabular Format */}
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ background: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Age</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px', fontWeight: 'bold' }}>{user.id}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.name}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{user.age}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                <button 
                  onClick={() => handleViewProfile(user.id)} 
                  style={{ marginRight: '10px', padding: '5px 10px' }}
                >
                  View Profile
                </button>
                <button 
                  onClick={() => handleRemoveUser(user.id)} 
                  style={{ padding: '5px 10px' }}
                >
                  Remove User
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add New User Form */}
      <hr style={{ marginTop: '20px' }} />
      <h4>Add New User</h4>
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Name"
          ref={nameRef}
          required
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <input
          type="number"
          placeholder="Age"
          ref={ageRef}
          required
          style={{ marginRight: '10px', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 15px' }}>Add User</button>
      </form>
    </div>
  );
};

export default UserList;