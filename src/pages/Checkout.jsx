// src/pages/Checkout.jsx
import axios from 'axios';
import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

function Checkout() {
  const {
    cartItems,
    getTotalPrice,
    clearCart,
    orderType,
    deliveryInfo,
    setDeliveryInfo,
    tableNumber,
    setTableNumber
  } = useOrder();
  
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post('http://localhost:5000/api/orders', {
        items: cartItems.map(item => ({
          id: item.id, // menuItemId
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        orderType,
        tableNumber: orderType === 'sur-place' ? tableNumber : undefined,
        deliveryAddress: orderType === 'livraison' ? {
          street: deliveryInfo.address,
          instructions: deliveryInfo.instructions
        } : undefined,
        deliveryPhone: deliveryInfo.phone || undefined,
        customerName,
        customerEmail: '', // if you add email field
        specialInstructions,
        paymentMethod: 'cash' // can add payment selection later
      });

      alert('Commande confirmée avec succès!');
      clearCart();
      navigate('/order-confirmation');
    } catch (error) {
      alert('Erreur lors de la commande');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <h2>Votre panier est vide</h2>
        <button onClick={() => navigate('/menu')}>Retour au menu</button>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Finaliser votre commande</h1>
      
      <div className="checkout-container">
        {/* Order Summary */}
        <div className="order-summary">
          <h2>Résumé de la commande</h2>
          
          <div className="order-type-badge">
            {orderType === 'sur-place' && '🍽️ Sur Place'}
            {orderType === 'emporter' && '🛍️ À Emporter'}
            {orderType === 'livraison' && '🛵 Livraison'}
          </div>

          {cartItems.map(item => (
            <div key={item.id} className="summary-item">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          
          <div className="summary-total">
            <strong>Total</strong>
            <strong>${getTotalPrice().toFixed(2)}</strong>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="checkout-form">
          <div className="form-group">
            <label>Nom:</label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              required
            />
          </div>

          {/* Sur Place - Table Number */}
          {orderType === 'sur-place' && (
            <div className="form-group">
              <label>Numéro de table:</label>
              <input
                type="number"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                required
                min="1"
              />
            </div>
          )}

          {/* Livraison - Delivery Info */}
          {orderType === 'livraison' && (
            <>
              <div className="form-group">
                <label>Adresse de livraison:</label>
                <input
                  type="text"
                  value={deliveryInfo.address}
                  onChange={(e) => setDeliveryInfo({
                    ...deliveryInfo,
                    address: e.target.value
                  })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Téléphone:</label>
                <input
                  type="tel"
                  value={deliveryInfo.phone}
                  onChange={(e) => setDeliveryInfo({
                    ...deliveryInfo,
                    phone: e.target.value
                  })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Instructions de livraison (optionnel):</label>
                <textarea
                  value={deliveryInfo.instructions}
                  onChange={(e) => setDeliveryInfo({
                    ...deliveryInfo,
                    instructions: e.target.value
                  })}
                  placeholder="Code porte, étage, etc."
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label>Instructions spéciales (optionnel):</label>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Allergies, préférences, etc."
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="back-btn"
              onClick={() => navigate('/menu')}
            >
              ← Continuer les achats
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Confirmer la commande'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;