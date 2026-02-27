import React, { useState } from 'react';
import Navbar from './component/Navbar';
import Home from './component/Home';
import Login from './login/login';

// import BookForm from './component/BookForm'

export default function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);

  const handleLoginClick = () => setShowLogin(true);
  const handleCloseLogin = () => setShowLogin(false);
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    // you can do additional things here, e.g. save to context or localStorage
  };

  return (
    <div>
      <Navbar onLoginClick={handleLoginClick} user={user} />
      {showLogin ? (
        <Login onClose={handleCloseLogin} onLogin={handleLoginSuccess} />
      ) : (
        <Home />
      )}
    </div>
  );
}
