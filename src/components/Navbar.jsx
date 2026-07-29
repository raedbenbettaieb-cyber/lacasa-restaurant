// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems, getTotalPrice } = useOrder();
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <nav className="navbar-v2">
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <div className="logo-circle-wrapper">
              <img 
                src="/images/logo.png" 
                alt="La Casa" 
                className="logo-image"
              />
            </div>
            <span className="logo-text">LA CASA</span>
          </Link>

          {/* Navigation Links */}
          <div className="nav-links-v2">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
              Accueil
            </Link>
            <Link to="/menu" className={`nav-link ${location.pathname === '/menu' ? 'active' : ''}`}>
              Menu
            </Link>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>
              À Propos
            </Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
              Contact
            </Link>
          </div>

          {/* Right Side */}
          <div className="nav-actions">
            <button 
              className="nav-cart-btn"
              onClick={() => setIsCartOpen(!isCartOpen)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {totalItems > 0 && (
                <span className="nav-cart-count">{totalItems}</span>
              )}
            </button>
            
            <Link to="/checkout" className="signup-btn">Commander</Link>
          </div>
        </div>
      </nav>

      {/* Cart Dropdown */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-dropdown-nav" onClick={(e) => e.stopPropagation()}>
            <div className="cart-dropdown-header">
              <h3>🛒 Votre Panier</h3>
              <button 
                className="cart-dropdown-close"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-dropdown-empty">
                <span className="empty-icon">🛒</span>
                <p>Votre panier est vide</p>
                <Link 
                  to="/menu" 
                  className="go-to-menu-btn"
                  onClick={() => setIsCartOpen(false)}
                >
                  Voir le menu
                </Link>
              </div>
            ) : (
              <>
                <div className="cart-dropdown-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-dropdown-item">
                      <div className="cart-item-info">
                        <span className="cart-item-name">{item.name}</span>
                        <span className="cart-item-qty">x{item.quantity}</span>
                      </div>
                      <span className="cart-item-price">{(item.price * item.quantity).toFixed(2)} €</span>
                    </div>
                  ))}
                </div>
                <div className="cart-dropdown-footer">
                  <div className="cart-total-line">
                    <span>Total</span>
                    <strong>{getTotalPrice().toFixed(2)} €</strong>
                  </div>
                  <button 
                    className="checkout-dropdown-btn"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                  >
                    Commander
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;