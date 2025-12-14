// frontend/src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

// Auth
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Admin
import AdminLayout from "./admin/AdminLayout";
import ProductsList from "./admin/ProductsAdmin/ProductsList";
import ProductForm from "./admin/ProductsAdmin/ProductForm";

// Hooks
import { useAuth } from "./contexts/AuthContext";

/**
 * ProtectedRoute: allows only authenticated users
 */
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

/**
 * AdminRoute: allows only admin users
 */
function AdminRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!user.isAdmin) return <Navigate to="/" replace />;
  return children;
}

/**
 * RootRoute: when opening "/", if not authenticated send to /login,
 * otherwise render the Home page.
 */
function RootRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Home />;
}

export default function App() {
  return (
    <Routes>
      {/* Opening root: show login if not authenticated, else Home */}
      <Route path="/" element={<RootRoute />} />

      {/* Public-ish pages (Product, Cart) but require login to checkout */}
      <Route path="/product/:id" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin area (protected) */}
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        {/* inside AdminLayout you should have an <Outlet /> to render these */}
        <Route path="products" element={<ProductsList />} />
        <Route path="products/new" element={<ProductForm />} />
        <Route path="products/:id/edit" element={<ProductForm />} />
      </Route>

      {/* Fallback 404 */}
      <Route path="*" element={<div className="p-8 text-xl">Page not found</div>} />
    </Routes>
  );
}
