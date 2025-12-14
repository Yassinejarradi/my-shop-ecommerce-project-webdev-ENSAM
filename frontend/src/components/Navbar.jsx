// frontend/src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar({ onOpenCart, onSearch, searchValue, setSearchValue }) {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  const totalItems = cart.reduce((s, i) => s + (i.qty || 0), 0);

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-2xl font-bold text-indigo-600">MyShop</Link>
            <nav className="hidden md:flex space-x-3">
              <Link to="/" className="text-gray-700 hover:text-indigo-600">Home</Link>
              <Link to="/products" className="text-gray-700 hover:text-indigo-600">Products</Link>
            </nav>
          </div>

          <div className="flex-1 px-4">
            <div className="max-w-xl mx-auto">
              <label className="sr-only">Search</label>
              <div className="relative">
                <input
                  value={searchValue}
                  onChange={(e) => { setSearchValue(e.target.value); onSearch(e.target.value); }}
                  className="w-full border rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  placeholder="Search products, e.g. 'sweat', 'running'..."
                />
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                {/* show user name */}
                <div className="hidden sm:block text-sm text-gray-700">
                  Bonjour, <span className="font-medium">{user.name || user.email}</span>
                </div>

                {/* admin quick link */}
                {user.isAdmin && (
                  <Link to="/admin/products" className="text-sm text-gray-700 hover:underline">
                    Admin
                  </Link>
                )}

                {/* logout button */}
                <button
                  onClick={() => logout()}
                  className="text-sm text-red-600 hover:underline"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="hidden sm:inline-block text-sm text-gray-700 hover:underline">Login</Link>
            )}

            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center p-2 rounded-md hover:bg-gray-100"
              aria-label="Open cart"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6.4A1 1 0 007.8 21h8.4a1 1 0 00.98-.8L18 13M7 13h10" />
              </svg>

              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1.5">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
