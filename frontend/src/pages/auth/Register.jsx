// frontend/src/pages/auth/Register.jsx
import React, { useState } from "react";
import client from "../../api/client";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await client.post("/auth/register", values);
      alert("Account created successfully!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg p-8 rounded-md max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Create an account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block font-medium mb-1">Name</label>
            <input
              name="name"
              value={values.name}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Password</label>
            <input
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
              placeholder="********"
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded"
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>
      </div>
    </div>
  );
}
