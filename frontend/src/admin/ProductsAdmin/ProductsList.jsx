// frontend/src/admin/ProductsAdmin/ProductsList.jsx
import React, { useEffect, useState } from "react";
import client from "../../api/client";
import { Link } from "react-router-dom";

export default function ProductsList() {
  const [products, setProducts] = useState([]);

  // Fetch all products on load
  useEffect(() => {
    client.get("/products").then((res) => setProducts(res.data));
  }, []);

  function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    client.delete(`/products/${id}`).then(() => {
      setProducts((prev) => prev.filter((p) => p._id !== id));
    });
  }

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Manage Products</h1>
        <Link
          to="/admin/products/new"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="w-full bg-white border shadow">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">Title</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Stock</th>
              <th className="p-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td className="p-3 border">{p.title}</td>
                <td className="p-3 border">{p.price} €</td>
                <td className="p-3 border">{p.stock}</td>
                <td className="p-3 border space-x-2">
                  <Link
                    to={`/admin/products/${p._id}/edit`}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
