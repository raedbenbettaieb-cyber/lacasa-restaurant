// src/pages/OrderConfirmation.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

function OrderConfirmation() {
  const navigate = useNavigate();
  const { orderType } = useOrder();

  const getEstimatedTime = () => {
    switch (orderType) {
      case 'sur-place':
        return '15-20 minutes';
      case 'emporter':
        return '20-25 minutes';
      case 'livraison':
        return '30-45 minutes';
      default:
        return '20-30 minutes';
    }
  };

  return (
    <div className="order-confirmation">
      <div className="confirmation-content">
        <div className="confirmation-icon">✅</div>
        <h1>Commande Confirmée!</h1>
        <p>Merci pour votre commande!</p>
        
        <div className="confirmation-details">
          <div className="detail-item">
            <span>Type de commande:</span>
            <strong>
              {orderType === 'sur-place' && '🍽️ Sur Place'}
              {orderType === 'emporter' && '🛍️ À Emporter'}
              {orderType === 'livraison' && '🛵 Livraison'}
            </strong>
          </div>
          
          <div className="detail-item">
            <span>Temps estimé:</span>
            <strong>{getEstimatedTime()}</strong>
          </div>
        </div>

        <button onClick={() => navigate('/menu')}>
          Commander à nouveau
        </button>
      </div>
    </div>
  );
}

export default OrderConfirmation;