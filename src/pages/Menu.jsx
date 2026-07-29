// src/pages/Menu.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { useOrder } from '../context/OrderContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/menu';

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const { addToCart, orderType } = useOrder();
  const navigate = useNavigate();

  // Fetch menu from API
  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    try {
      const res = await axios.get(API_URL);
      setMenuItems(res.data);
      setLoading(false);
    } catch (err) {
      setError('Impossible de charger le menu');
      setLoading(false);
    }
  };

  const categories = useMemo(() => ['all', ...new Set(menuItems.map(item => item.category))], [menuItems]);

  const filteredItems = useMemo(() => {
    let items = [...menuItems];
    if (selectedCategory !== 'all') items = items.filter(item => item.category === selectedCategory);
    if (searchTerm.trim() !== '') {
      const searchLower = searchTerm.toLowerCase();
      items = items.filter(item =>
        item.name.toLowerCase().includes(searchLower) ||
        item.description.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower)
      );
    }
    if (priceRange.min !== '') items = items.filter(item => item.price >= parseFloat(priceRange.min));
    if (priceRange.max !== '') items = items.filter(item => item.price <= parseFloat(priceRange.max));
    return items;
  }, [menuItems, selectedCategory, searchTerm, priceRange]);

  const categoryCount = useMemo(() => {
    const count = {};
    categories.forEach(cat => {
      count[cat] = cat === 'all' ? menuItems.length : menuItems.filter(item => item.category === cat).length;
    });
    return count;
  }, [menuItems, categories]);

  const handleAddToCart = (item) => {
    if (!orderType) {
      alert("⚠️ Veuillez d'abord choisir votre type de commande");
      navigate('/');
      return;
    }
    addToCart(item);
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<span>✨ ${item.name} ajouté!</span><span class="notification-price">${Number(item.price).toFixed(2)} €</span>`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  };

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
    setPriceRange({ min: '', max: '' });
  };

  const hasActiveFilters = selectedCategory !== 'all' || searchTerm !== '' || priceRange.min !== '' || priceRange.max !== '';

  if (loading) {
    return (
      <div className="menu-page">
        <div className="menu-header">
          <h1>MENU STELLAIRE</h1>
          <p className="menu-subtitle">Une expérience gastronomique du futur</p>
        </div>
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <p className="loading-text">CHARGEMENT DU MENU...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="menu-page">
        <div className="menu-header">
          <h1>MENU STELLAIRE</h1>
        </div>
        <div className="no-results">
          <span className="no-results-icon">⚠️</span>
          <h3>{error}</h3>
          <p>Vérifiez que le serveur backend est en cours d'exécution</p>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-page">
      <div className="menu-header">
        <h1>MENU STELLAIRE</h1>
        <p className="menu-subtitle">Une expérience gastronomique du futur</p>
      </div>

      {/* Search Bar */}
      <div className="search-bar-container">
        <div className="search-bar-wrapper">
          <span className="search-bar-icon">🔍</span>
          <input
            type="text"
            placeholder="Rechercher un plat, une catégorie..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-bar-input"
          />
          {searchTerm && (
            <button className="search-bar-clear" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>
        {hasActiveFilters && (
          <button className="clear-search-btn" onClick={clearFilters}>
            Effacer les filtres
          </button>
        )}
      </div>

      <div className="menu-layout">
        <aside className="menu-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title"><span className="sidebar-icon">📋</span>Catégories</h3>
            <div className="category-list">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-item ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  <span className="category-name">{category === 'all' ? 'Tout le menu' : category}</span>
                  <span className="category-count">{categoryCount[category]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title"><span className="sidebar-icon">💰</span>Prix</h3>
            <div className="price-filter">
              <div className="price-inputs">
                <input type="number" placeholder="Min €" value={priceRange.min} onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })} className="price-input" min="0" />
                <span className="price-separator">-</span>
                <input type="number" placeholder="Max €" value={priceRange.max} onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })} className="price-input" min="0" />
              </div>
            </div>
          </div>

          {hasActiveFilters && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              ✕ Effacer tous les filtres
            </button>
          )}

          <div className="results-info">
            <span className="results-count">{filteredItems.length}</span>
            <span className="results-label">plats trouvés</span>
          </div>
        </aside>

        <main className="menu-content">
          {filteredItems.length === 0 ? (
            <div className="no-results">
              <span className="no-results-icon">🔍</span>
              <h3>Aucun plat trouvé</h3>
              <p>Essayez de modifier vos critères de recherche</p>
              <button onClick={clearFilters} className="clear-filters-btn">Effacer les filtres</button>
            </div>
          ) : (
            <div className="menu-grid">
              {filteredItems.map((item, index) => (
                <div key={item.id} className="menu-item" style={{ animationDelay: `${index * 0.05}s` }}>
                  {item.popular && <div className="popular-badge">★ Populaire</div>}
                  
                  <div className="menu-item-header">
                    {/* Show image if available, otherwise show emoji */}
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="menu-item-image"
                      />
                    ) : (
                      <span className="item-icon">{item.icon}</span>
                    )}
                    <div className="item-badges">
                      <span className="item-id">#{String(item.id).padStart(2, '0')}</span>
                      {item.rating > 0 && <span className="item-rating">★ {item.rating}</span>}
                    </div>
                  </div>
                  
                  <div className="menu-item-content">
                    <h3>{item.name}</h3>
                    <p className="description">{item.description}</p>
                    <div className="item-meta">
                      <span className="category-tag">{item.category}</span>
                      <span className="price">{Number(item.price).toFixed(2)} €</span>
                    </div>
                  </div>
                  
                  <button className="add-to-cart-btn" onClick={() => handleAddToCart(item)}>
                    <span>+</span> AJOUTER
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Menu;