import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import NavBar from './components/NavBar';
import Home from './components/Home';
import UserList from './components/UserList';
import Profile from './components/Profile';

const App = () => {
  return (
    <Router>
      <UserProvider>
        <NavBar />
        <div style={{ padding: '20px' }}>
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/profile/:id" element={<Profile />} />
            <Route path="/" element={<Home />} /> {/* Default route */}
          </Routes>
        </div>
      </UserProvider>
    </Router>
  );
};

export default App;