import React, { useState } from 'react';
import UserCard from './UserCard';
import './App.css';

const users = [
  { id: 1, name: 'Alice Waverly', age: 28, avatar: 'https://i.pravatar.cc/150?img=5', role: 'Senior Designer' },
  { id: 2, name: 'Bob Vance', age: 41, avatar: 'https://i.pravatar.cc/150?img=11', role: 'Project Manager' },
  { id: 3, name: 'Charlie Kim', age: 22, avatar: 'https://i.pravatar.cc/150?img=12', role: 'Junior Developer' },
  { id: 4, name: 'Diana Lopez', age: 31, avatar: 'https://i.pravatar.cc/150?img=16', role: 'UX Research' },
  { id: 5, name: 'Evan Wright', age: 26, avatar: 'https://i.pravatar.cc/150?img=33', role: 'Backend Dev' },
  { id: 6, name: 'Fiona Gallagher', age: 35, avatar: 'https://i.pravatar.cc/150?img=42', role: 'DevOps Lead' },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Team Directory</h1>
        <p>Meet our amazing team members</p>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </header>
      <div className="user-grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              age={user.age}
              avatar={user.avatar}
              role={user.role}
            />
          ))
        ) : (
          <div className="no-results">
            <p>No members found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
