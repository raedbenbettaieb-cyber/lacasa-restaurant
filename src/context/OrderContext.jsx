// src/context/OrderContext.jsx
import React, { createContext, useState, useContext } from 'react';

// Create the context
const OrderContext = createContext();

// Custom hook to use the order context
export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};

// Provider component
export const OrderProvider = ({ children }) => {
  // State for cart items
  const [cartItems, setCartItems] = useState([]);
  
  // State for order type
  const [orderType, setOrderType] = useState(null);
  
  // State for delivery information
  const [deliveryInfo, setDeliveryInfo] = useState({
    address: '',
    phone: '',
    instructions: ''
  });

  // State for table number (for "Sur Place")
  const [tableNumber, setTableNumber] = useState('');

  // Add item to cart
  const addToCart = (item) => {
    setCartItems(prevItems => {
      // Check if item already exists in cart
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        // Increase quantity if item exists
        return prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      
      // Add new item with quantity 1
      return [...prevItems, { ...item, quantity: 1 }];
    });
  };

  // Remove item from cart
  const removeFromCart = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  // Update item quantity
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // Calculate total price
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    setOrderType(null);
    setDeliveryInfo({
      address: '',
      phone: '',
      instructions: ''
    });
    setTableNumber('');
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    clearCart,
    orderType,
    setOrderType,
    deliveryInfo,
    setDeliveryInfo,
    tableNumber,
    setTableNumber
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
};