// src/admin/pages/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/stats');
      setStats(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <AdminLayout><div>Chargement...</div></AdminLayout>;

  const statCards = [
    { label: 'Commandes totales', value: stats?.totalOrders || 0, icon: '📦' },
    { label: 'En attente', value: stats?.pendingOrders || 0, icon: '⏳' },
    { label: 'Aujourd\'hui', value: stats?.todayOrders || 0, icon: '📅' },
    { label: 'Revenu total', value: `${(stats?.totalRevenue || 0).toFixed(2)} €`, icon: '💰' },
  ];

  return (
    <AdminLayout>
      <div className="admin-dashboard">
        <h1>Dashboard</h1>
        <div className="stats-grid">
          {statCards.map((card, index) => (
            <div key={index} className="stat-card">
              <span className="stat-icon">{card.icon}</span>
              <div>
                <p className="stat-label">{card.label}</p>
                <h3>{card.value}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;