// src/admin/pages/AdminMenu.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';

function AdminMenu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', category: 'Entrées',
    icon: '🍽️', popular: false, rating: 0, available: true,
    ingredients: '', allergens: '', preparationTime: 15
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchMenu(); }, []);

  const fetchMenu = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/menu');
      setMenuItems(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('description', form.description);
    formData.append('price', form.price);
    formData.append('category', form.category);
    formData.append('icon', form.icon);
    formData.append('popular', form.popular);
    formData.append('rating', form.rating);
    formData.append('available', form.available);
    formData.append('ingredients', JSON.stringify(
      form.ingredients.split(',').map(s => s.trim()).filter(Boolean)
    ));
    formData.append('allergens', JSON.stringify(
      form.allergens.split(',').map(s => s.trim()).filter(Boolean)
    ));
    formData.append('preparationTime', form.preparationTime);
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/menu/${editingId}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post('http://localhost:5000/api/menu', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      resetForm();
      fetchMenu();
    } catch (error) {
      alert('Erreur');
      console.error(error);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      icon: item.icon,
      popular: item.popular,
      rating: item.rating,
      available: item.available,
      ingredients: Array.isArray(item.ingredients) ? item.ingredients.join(', ') : item.ingredients || '',
      allergens: Array.isArray(item.allergens) ? item.allergens.join(', ') : item.allergens || '',
      preparationTime: item.preparationTime,
    });
    setImageFile(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cet élément ?')) {
      await axios.delete(`http://localhost:5000/api/menu/${id}`);
      fetchMenu();
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setImageFile(null);
    setForm({
      name: '', description: '', price: '', category: 'Entrées',
      icon: '🍽️', popular: false, rating: 0, available: true,
      ingredients: '', allergens: '', preparationTime: 15
    });
  };

  if (loading) return <AdminLayout><div>Chargement...</div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="admin-menu">
        <h1>Gestion du Menu</h1>

        <form onSubmit={handleSubmit} className="menu-form" encType="multipart/form-data">
          <h2>{editingId ? 'Modifier' : 'Ajouter'} un plat</h2>
          
          <div className="form-row">
            <input placeholder="Nom" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
            <input placeholder="Prix (€)" type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
          </div>
          
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} required />
          
          <div className="form-row">
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              <option>Entrées</option>
              <option>Plats</option>
              <option>Desserts</option>
              <option>Boissons</option>
            </select>
            <input placeholder="Icône emoji" value={form.icon} onChange={e => setForm({...form, icon: e.target.value})} />
          </div>
          
          {/* Image Upload */}
          <div className="form-group">
            <label>Image du plat</label>
            <input 
              type="file" 
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
            {imageFile && <small>{imageFile.name}</small>}
          </div>
          
          <div className="form-row">
            <label><input type="checkbox" checked={form.popular} onChange={e => setForm({...form, popular: e.target.checked})} /> Populaire</label>
            <label><input type="checkbox" checked={form.available} onChange={e => setForm({...form, available: e.target.checked})} /> Disponible</label>
            <input placeholder="Note (0-5)" type="number" step="0.1" min="0" max="5" value={form.rating} onChange={e => setForm({...form, rating: e.target.value})} style={{width:'100px'}} />
          </div>
          
          <input placeholder="Ingrédients (séparés par virgule)" value={form.ingredients} onChange={e => setForm({...form, ingredients: e.target.value})} />
          <input placeholder="Allergènes (séparés par virgule)" value={form.allergens} onChange={e => setForm({...form, allergens: e.target.value})} />
          
          <div className="form-actions">
            <button type="submit">{editingId ? 'Modifier' : 'Ajouter'}</button>
            {editingId && <button type="button" onClick={resetForm}>Annuler</button>}
          </div>
        </form>

        <table className="menu-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Icône</th>
              <th>Nom</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => (
              <tr key={item.id}>
                <td>
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} style={{width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover'}} />
                  ) : (
                    <span style={{fontSize: '2rem'}}>{item.icon}</span>
                  )}
                </td>
                <td>{item.icon}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{Number(item.price).toFixed(2)} €</td>
                <td>
                  <button onClick={() => handleEdit(item)}>✏️</button>
                  <button onClick={() => handleDelete(item.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}

export default AdminMenu;