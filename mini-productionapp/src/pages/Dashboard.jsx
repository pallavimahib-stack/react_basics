import React from 'react';
import { ShoppingBag, Users, TrendingUp, DollarSign } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Products', value: '1,234', icon: <ShoppingBag size={24} />, color: '#6366f1' },
    { label: 'Total Users', value: '856', icon: <Users size={24} />, color: '#10b981' },
    { label: 'Total Revenue', value: '$45,890', icon: <DollarSign size={24} />, color: '#f59e0b' },
    { label: 'Orders Today', value: '42', icon: <TrendingUp size={24} />, color: '#ef4444' },
  ];

  return (
    <div className="dashboard-page">
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-info">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-value">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="overview-section">
        <div className="overview-card">
          <h3>Recent Activity</h3>
          <p>No recent activity to show.</p>
        </div>
      </div>

      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          margin-bottom: 32px;
        }

        .stat-card {
          background: white;
          padding: 24px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          gap: 20px;
          transition: transform 0.2s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
        }

        .stat-icon {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 14px;
          color: #64748b;
          font-weight: 500;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #0f172a;
        }

        .overview-section {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .overview-card {
          background: white;
          padding: 32px;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          min-height: 300px;
        }

        .overview-card h3 {
          font-size: 18px;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 20px;
        }

        .overview-card p {
          color: #94a3b8;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
