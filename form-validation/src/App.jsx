import React from 'react';
import RegistrationForm from './components/RegistrationForm';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <main className="main-content">
        <RegistrationForm />
      </main>
    </div>
  );
}

export default App;
