import React from 'react';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import { useTheme } from './context/ThemeContext';
import './App.css';

function App() {
  const { theme } = useTheme();

  return (
    <div className={`app-container ${theme}`}>
      <Navbar />
      <MainContent />
      <footer className="footer">
        <p>&copy; 2026 ThemeApp. Built with React Context API.</p>
      </footer>
    </div>
  );
}

export default App;
