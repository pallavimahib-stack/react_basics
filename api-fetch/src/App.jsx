import { useState, useEffect } from 'react';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>User Directory</h1>
        <p>Fetching data from JSONPlaceholder API</p>
      </header>

      {loading && (
        <div className="status-container">
          <div className="loader"></div>
          <p>Loading premium experience...</p>
        </div>
      )}

      {error && (
        <div className="status-container error">
          <div className="error-icon">!</div>
          <p>Oops! {error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      )}

      {!loading && !error && (
        <div className="user-grid">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p className="username">@{user.username}</p>
                <div className="user-details">
                  <span>📧 {user.email}</span>
                  <span>🌐 {user.website}</span>
                  <span>🏢 {user.company.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;
