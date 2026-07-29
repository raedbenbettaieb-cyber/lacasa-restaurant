// src/components/OrderTypeSelector.jsx
import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

function OrderTypeSelector() {
  const { setOrderType, orderType } = useOrder();
  const navigate = useNavigate();

  const orderTypes = [
    {
      id: 'sur-place',
      title: 'Sur Place',
      icon: '🍽️',
      description: 'Mangez dans notre restaurant',
      color: '#e74c3c'
    },
    {
      id: 'emporter',
      title: 'À Emporter',
      icon: '🛍️',
      description: 'Récupérez votre commande',
      color: '#3498db'
    },
    {
      id: 'livraison',
      title: 'Livraison',
      icon: '🛵',
      description: 'Livré chez vous',
      color: '#2ecc71'
    }
  ];

  const handleOrderTypeSelect = (typeId) => {
    setOrderType(typeId);
    // Navigate to menu to start ordering
    navigate('/menu');
  };

  return (
    <div className="order-type-selector">
      <h2>Comment souhaitez-vous commander ?</h2>
      <div className="order-types-grid">
        {orderTypes.map(type => (
          <div
            key={type.id}
            className={`order-type-card ${orderType === type.id ? 'selected' : ''}`}
            onClick={() => handleOrderTypeSelect(type.id)}
            style={{ borderColor: type.color }}
          >
            <div className="order-type-icon" style={{ fontSize: '3rem' }}>
              {type.icon}
            </div>
            <h3 style={{ color: type.color }}>{type.title}</h3>
            <p>{type.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderTypeSelector;