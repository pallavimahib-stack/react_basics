import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <header className="main-header">
          <div className="header-left">
            <h2>Welcome, {user?.name}</h2>
          </div>
          <div className="header-right">
            <div className="user-profile">
              <div className="avatar">
                <User size={20} />
              </div>
              <div className="user-info">
                <span className="username">{user?.name}</span>
                <span className="role">{user?.role}</span>
              </div>
            </div>
          </div>
        </header>
        <main className="content-area">
          <Outlet />
        </main>
      </div>

      <style>{`
        .dashboard-layout {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
        }

        .main-content {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
        }

        .main-header {
          height: 80px;
          background: white;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .header-left h2 {
          font-size: 20px;
          font-weight: 600;
          color: #0f172a;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 6px 12px;
          border-radius: 12px;
          background: #f1f5f9;
        }

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #6366f1;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .username {
          font-size: 14px;
          font-weight: 600;
          color: #1e293b;
        }

        .role {
          font-size: 12px;
          color: #64748b;
          text-transform: capitalize;
        }

        .content-area {
          flex: 1;
          padding: 32px;
          background: #f8fafc;
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
