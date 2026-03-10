import React, { useState, useContext } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import AuthContext from './context/AuthContext';
import './App.css';

function App() {
  const { currentUser } = useContext(AuthContext);
  const [authMode, setAuthMode] = useState('login');

  const handleLoginSuccess = (user) => {
    console.log('Logged in:', user);
  };

  const handleSignupSuccess = (user) => {
    console.log('Signed up:', user);
  };

  const renderContent = () => {
    if (currentUser) {
      if (currentUser.role === 'admin') {
        return <AdminDashboard />;
      } else {
        return <UserDashboard />;
      }
    }

    if (authMode === 'login') {
      return (
        <Login
          onSwitchToSignup={() => setAuthMode('signup')}
          onLoginSuccess={handleLoginSuccess}
        />
      );
    } else {
      return (
        <Signup
          onSwitchToLogin={() => setAuthMode('login')}
          onSignupSuccess={handleSignupSuccess}
        />
      );
    }
  };

  return (
    <div className="App">
      <Navbar
        onLogout={() => {}}
        currentUser={currentUser}
      />
      {renderContent()}
    </div>
  );
}

export default App;

