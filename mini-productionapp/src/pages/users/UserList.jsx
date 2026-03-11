import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Plus, UserMinus, UserPlus, Search } from 'lucide-react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    const data = await api.getUsers();
    setUsers(data);
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      await api.deleteUser(id);
      fetchUsers();
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="user-page">
      <header className="page-header">
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search users..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="add-button" onClick={() => alert('Add user functionalitiy!')}>
          <Plus size={18} />
          Add User
        </button>
      </header>

      <div className="table-container">
        {loading ? (
          <div className="loading-state">Loading users...</div>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="actions">
                    <button className="edit-btn"><UserPlus size={16} /></button>
                    <button className="delete-btn" onClick={() => handleDelete(user.id)}><UserMinus size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style>{`
        .user-page {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .search-bar {
          position: relative;
          width: 300px;
        }

        .search-bar svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
        }

        .search-bar input {
          width: 100%;
          padding: 10px 12px 10px 40px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          font-size: 14px;
        }

        .add-button {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #6366f1;
          color: white;
          padding: 10px 16px;
          border-radius: 10px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .add-button:hover {
          background: #4f46e5;
        }

        .table-container {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          overflow: hidden;
        }

        .user-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .user-table th {
          background: #f8fafc;
          padding: 16px;
          font-size: 14px;
          font-weight: 600;
          color: #64748b;
          border-bottom: 1px solid #e2e8f0;
        }

        .user-table td {
          padding: 16px;
          border-bottom: 1px solid #e2e8f0;
          color: #1e293b;
          font-size: 14px;
        }

        .role-badge {
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .role-badge.admin {
          background: #e0e7ff;
          color: #4338ca;
        }

        .role-badge.member {
          background: #f1f5f9;
          color: #64748b;
        }

        .actions {
          display: flex;
          gap: 12px;
        }

        .actions button {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          padding: 8px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .edit-btn:hover { color: #6366f1; border-color: #6366f1; }
        .delete-btn:hover { color: #ef4444; border-color: #ef4444; }

        .loading-state {
          padding: 40px;
          text-align: center;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default UserList;
