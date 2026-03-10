import React, { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

function Navbar({ currentUser }) {
  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="#home">Iconic</a>
        </div>
        <div className="navbar-auth">
          {currentUser ? (
            <div className="user-menu">
              <span className="user-greeting">
                {currentUser.role === 'admin' ? '👑 ' : ''}{currentUser.name}
              </span>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </div>
          ) : (
            <>
              <span className="guest-text">Welcome to Iconic</span>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

