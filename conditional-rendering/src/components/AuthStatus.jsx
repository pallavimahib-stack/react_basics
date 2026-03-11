import { useState } from 'react';
import './AuthStatus.css';

const AuthStatus = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleAuth = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <div className="auth-container">
      {/* 1. Ternary Operator for Login/Logout Button */}
      {isLoggedIn ? (
        <div className="welcome-section">
          <h2 className="welcome-msg">Welcome back, User!</h2>
          <button className="auth-btn logout-btn" onClick={toggleAuth}>
            Logout
          </button>
        </div>
      ) : (
        <div className="login-section">
          <h2 className="welcome-msg">Please sign in to continue</h2>
          <button className="auth-btn" onClick={toggleAuth}>
            Login
          </button>
        </div>
      )}

      {/* 2. && Operator for extra information shown only when logged in */}
      {isLoggedIn && (
        <p className="info-text">
          Status: You are currently securely logged in.
        </p>
      )}
      
      {!isLoggedIn && (
        <p className="info-text">
          Status: Guest access.
        </p>
      )}
    </div>
  );
};

export default AuthStatus;
