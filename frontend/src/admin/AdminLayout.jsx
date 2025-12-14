// frontend/src/admin/AdminLayout.jsx
import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <nav className="space-y-3">
          <Link className="block hover:text-indigo-300" to="/admin/products">
            Manage Products
          </Link>
          <Link className="block hover:text-indigo-300" to="/admin/orders">
            Orders (soon)
          </Link>
        </nav>

        <hr className="border-gray-700 my-4" />

        {user && (
          <button
            onClick={logout}
            className="bg-red-600 w-full py-2 rounded text-white hover:bg-red-700"
          >
            Logout
          </button>
        )}
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
