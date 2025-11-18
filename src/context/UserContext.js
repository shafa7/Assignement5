import React, { createContext, useReducer } from 'react';
import { userReducer } from './UserReducer';

// 2 Default Users as required
const initialUsers = [
  { id: 101, name: 'Alice Smith', age: 28 },
  { id: 102, name: 'Bob Johnson', age: 35 },
];

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // useReducer hook
  const [users, dispatch] = useReducer(userReducer, initialUsers);

  return (
    <UserContext.Provider value={{ users, dispatch }}>
      {children}
    </UserContext.Provider>
  );
};