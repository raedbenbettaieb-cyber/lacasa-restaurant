// src/components/Cart.jsx
import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';

function Cart() {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice, 
    clearCart,
    orderType 
  } = useOrder();
  
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (!orderType) {
      alert("Veuillez d'abord choisir un type de commande");
      navigate('/');
      return;
    }
    navigate('/checkout');
    setIsOpen(false);
  };

  return (
    <div className="cart-container">
      {/* Cart Toggle Button */}
      <button 
        className="cart-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        🛒 Panier ({totalItems})
      </button>

      {/* Cart Dropdown */}
      {isOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h3>Votre Commande</h3>
            <button className="close-cart" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Votre panier est vide</p>
              <button onClick={() => { navigate('/menu'); setIsOpen(false); }}>
                Voir le menu
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">${item.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="cart-item-controls">
                      <div className="quantity-controls">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button 
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-footer">
                <div className="cart-total">
                  <strong>Total:</strong>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                
                <div className="cart-actions">
                  <button 
                    className="checkout-btn"
                    onClick={handleCheckout}
                  >
                    Commander
                  </button>
                  <button 
                    className="clear-cart-btn"
                    onClick={clearCart}
                  >
                    Vider le panier
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Cart;