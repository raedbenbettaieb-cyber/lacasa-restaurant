// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { AdminAuthProvider, useAdminAuth } from './admin/context/AdminAuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminOrders from './admin/pages/AdminOrders';
import AdminMenu from './admin/pages/AdminMenu';
import './styles/App.scss';

// Protected route component
function ProtectedRoute({ children }) {
  const { token, loading } = useAdminAuth();
  if (loading) return <div>Chargement...</div>;
  return token ? children : <Navigate to="/admin/login" />;
}

function App() {
  return (
    <AdminAuthProvider>
      <OrderProvider>
        <Router>
          <div className="App">
            <Routes>
              {/* Public routes - with navbar */}
              <Route path="/*" element={
                <>
                  <Navbar />
                  <main className="main-content">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/menu" element={<Menu />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/contact" element={<Contact />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/order-confirmation" element={<OrderConfirmation />} />
                    </Routes>
                  </main>
                </>
              } />

              {/* Admin routes - no navbar, different layout */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute><AdminOrders /></ProtectedRoute>} />
              <Route path="/admin/menu" element={<ProtectedRoute><AdminMenu /></ProtectedRoute>} />
            </Routes>
          </div>
        </Router>
      </OrderProvider>
    </AdminAuthProvider>
  );
}

export default App;