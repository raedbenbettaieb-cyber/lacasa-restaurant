const prisma = require('../config/db');

const getMenuItems = async (req, res) => {
  try {
    const menuItems = await prisma.menuItem.findMany({ orderBy: { createdAt: 'desc' } });
    // Add full URL for images
    const itemsWithImageUrl = menuItems.map(item => ({
      ...item,
      imageUrl: item.image ? `http://localhost:5000/uploads/${item.image}` : null
    }));
    res.json(itemsWithImageUrl);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createMenuItem = async (req, res) => {
  try {
    const data = { ...req.body };
    
    // If file uploaded, add image filename
    if (req.file) {
      data.image = req.file.filename;
    }
    
    // Parse JSON fields if they come as strings
    if (typeof data.ingredients === 'string') {
      data.ingredients = JSON.parse(data.ingredients);
    }
    if (typeof data.allergens === 'string') {
      data.allergens = JSON.parse(data.allergens);
    }
    if (data.price) data.price = parseFloat(data.price);
    if (data.rating) data.rating = parseFloat(data.rating);
    if (data.preparationTime) data.preparationTime = parseInt(data.preparationTime);
    if (data.popular) data.popular = data.popular === 'true' || data.popular === true;
    if (data.available) data.available = data.available === 'true' || data.available === true;

    const menuItem = await prisma.menuItem.create({ data });
    res.status(201).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateMenuItem = async (req, res) => {
  try {
    const data = { ...req.body };
    
    if (req.file) {
      data.image = req.file.filename;
    }
    
    if (typeof data.ingredients === 'string') {
      data.ingredients = JSON.parse(data.ingredients);
    }
    if (typeof data.allergens === 'string') {
      data.allergens = JSON.parse(data.allergens);
    }
    if (data.price) data.price = parseFloat(data.price);
    if (data.rating) data.rating = parseFloat(data.rating);
    if (data.preparationTime) data.preparationTime = parseInt(data.preparationTime);
    if (data.popular !== undefined) data.popular = data.popular === 'true' || data.popular === true;
    if (data.available !== undefined) data.available = data.available === 'true' || data.available === true;

    const menuItem = await prisma.menuItem.update({
      where: { id: parseInt(req.params.id) },
      data
    });
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteMenuItem = async (req, res) => {
  try {
    await prisma.menuItem.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: 'Menu item deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMenuItems, createMenuItem, updateMenuItem, deleteMenuItem };