// src/pages/Home.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

function Home() {
  const navigate = useNavigate();
  const { setOrderType } = useOrder();

  const customerAvatars = [
    'https://i.pravatar.cc/40?img=1',
    'https://i.pravatar.cc/40?img=2',
    'https://i.pravatar.cc/40?img=3',
    'https://i.pravatar.cc/40?img=4'
  ];

  const handleOrderType = (type) => {
    setOrderType(type);
    navigate('/menu');
  };

  return (
    <div className="home-v2">
      {/* Hero Section */}
      <section className="hero-v2">
        <div className="hero-container">
          {/* Left Column */}
          <div className="hero-left">
            <div className="hero-content">
              <h1 className="hero-title">
                Ce n'est pas juste de la <span className="highlight">Pizza</span>,
                <br />
                C'est une <span className="highlight accent">Expérience.</span>
              </h1>
              
              <p className="hero-description">
                Découvrez l'art de la pizza italienne authentique, préparée avec passion 
                et les meilleurs ingrédients. Chaque bouchée raconte une histoire.
              </p>

              {/* Voir le Menu Button */}
              <div className="hero-cta">
                <Link to="/menu" className="cta-primary">
                  Voir le Menu
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"></path>
                  </svg>
                </Link>
              </div>

              {/* Order Type Selection */}
              <div className="order-type-selection">
                <h3 className="order-type-title">Comment souhaitez-vous commander ?</h3>
                <div className="order-type-buttons">
                  <button className="order-type-btn sur-place" onClick={() => handleOrderType('sur-place')}>
                    <span className="order-icon">🍽️</span>
                    <span className="order-text">
                      <strong>Sur Place</strong>
                      <small>Mangez au restaurant</small>
                    </span>
                  </button>
                  
                  <button className="order-type-btn emporter" onClick={() => handleOrderType('emporter')}>
                    <span className="order-icon">🛍️</span>
                    <span className="order-text">
                      <strong>À Emporter</strong>
                      <small>Récupérez votre commande</small>
                    </span>
                  </button>
                  
                  <button className="order-type-btn livraison" onClick={() => handleOrderType('livraison')}>
                    <span className="order-icon">🛵</span>
                    <span className="order-text">
                      <strong>Livraison</strong>
                      <small>Livré chez vous</small>
                    </span>
                  </button>
                </div>
              </div>

              {/* Social Proof */}
              <div className="social-proof">
                <div className="avatar-stack">
                  {customerAvatars.map((avatar, index) => (
                    <div 
                      key={index} 
                      className="avatar-circle"
                      style={{ 
                        backgroundImage: `url(${avatar})`,
                        zIndex: 4 - index,
                        marginLeft: index > 0 ? '-12px' : '0'
                      }}
                    />
                  ))}
                </div>
                <div className="rating-info">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  <span className="review-count">45+ Avis Clients</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pizza Display */}
          <div className="hero-right">
            <div className="pizza-display">
              <div className="pizza-main-circle">
                <div className="pizza-image-container">
                  <img src="/images/pizza-main.png" alt="Pizza Premium La Casa" className="pizza-real-image" />
                  <div className="stone-plate"></div>
                </div>
                
                <div className="floating-element basil-1">🌿</div>
                <div className="floating-element basil-2">🌿</div>
                <div className="floating-element basil-3">🌿</div>
                <div className="floating-element pepperoni-1">🍅</div>
                <div className="floating-element pepperoni-2">🧀</div>
                <div className="floating-element pepperoni-3">🌶️</div>
                <div className="floating-element oregano-1">🌿</div>
                <div className="floating-element oregano-2">✨</div>
                
                <div className="decorative-ring ring-1"></div>
                <div className="decorative-ring ring-2"></div>
                <div className="decorative-ring ring-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;