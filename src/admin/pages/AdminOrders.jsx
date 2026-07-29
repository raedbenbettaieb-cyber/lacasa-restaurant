// src/admin/pages/AdminOrders.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

const statusLabels = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  preparing: 'En préparation',
  ready: 'Prête',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const statusColors = {
  pending: '#f39c12',
  confirmed: '#3498db',
  preparing: '#9b59b6',
  ready: '#2ecc71',
  delivered: '#1abc9c',
  cancelled: '#e74c3c',
};

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders');
      setOrders(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      ));
    } catch (error) {
      alert('Erreur lors de la mise à jour');
    }
  };

  if (loading) return <AdminLayout><div>Chargement...</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="admin-orders">
        <h1>Commandes</h1>
        <table className="orders-table">
          <thead>
            <tr>
              <th>N°</th>
              <th>Client</th>
              <th>Type</th>
              <th>Total</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>{order.orderNumber}</td>
                <td>{order.customerName}</td>
                <td>{order.orderType}</td>
                <td>{order.total?.toFixed(2)} €</td>
                <td>
                  <span style={{ color: statusColors[order.status] }}>
                    {statusLabels[order.status]}
                  </span>
                </td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    {Object.keys(statusLabels).map(status => (
                      <option key={status} value={status}>
                        {statusLabels[status]}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default AdminOrders;