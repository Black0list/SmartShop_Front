import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Login from "./pages/auth/Login.jsx";
import Profile from "./pages/auth/Profile.jsx";
import Shop from "./pages/shop/Shop.jsx";
import AdminProducts from "./pages/admin/AdminProducts.jsx";
import AdminOrders from "./pages/admin/AdminOrders.jsx";
import AdminClients from "./pages/admin/AdminClients.jsx";
import AdminPromoCodes from "./pages/admin/AdminPromoCodes.jsx";
import Cart from "./pages/shop/Cart.jsx";

const AdminRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user || user.role !== 'ADMIN') {
    return <Navigate to="/profile" />;
  }
  return children;
};

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" />;
  }
  return children;
};

function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/profile" />} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Admin Only Routes */}
      <Route path="/shop" element={<AdminRoute><Shop /></AdminRoute>} />
      <Route path="/cart" element={<AdminRoute><Cart /></AdminRoute>} />
      <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
      <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
      <Route path="/admin/clients" element={<AdminRoute><AdminClients /></AdminRoute>} />
      <Route path="/admin/promocodes" element={<AdminRoute><AdminPromoCodes /></AdminRoute>} />

      <Route path="/" element={<Navigate to={user ? "/profile" : "/login"} />} />
      <Route path="*" element={<Navigate to={user ? "/profile" : "/login"} />} />
    </Routes>
  );
}

export default App;
