// frontend/src/pages/auth/Login.jsx
import React, { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import client from "../../api/client";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (user.isAdmin) navigate("/admin/products", { replace: true });
      else navigate("/", { replace: true });
    }
  }, [user, navigate]);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const u = await login({ email, password });
      if (u && u.isAdmin) navigate("/admin/products", { replace: true });
      else navigate("/", { replace: true });
    } catch (err) {
      console.error(err);
      // si backend envoie message
      const msg = err?.response?.data?.msg || "Login failed — check credentials";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg p-8 rounded-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4">Sign in</h1>

        {error && (
          <div className="mb-4 p-2 bg-red-100 text-red-800 rounded">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-4 text-center">
          <span className="text-sm text-gray-600">No account? </span>
          <Link to="/register" className="text-indigo-600 hover:underline text-sm">Create one</Link>
        </div>
      </div>
    </div>
  );
}
