// frontend/src/pages/Product.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import { useCart } from "../contexts/CartContext";

export default function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-xl">Loading...</div>;
  if (!product) return <div className="text-xl">Product not found</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

      <div className="h-64 bg-gray-100 flex justify-center items-center mb-4">
        <img
          src={product.image || "/placeholder.png"}
          alt={product.title}
          className="max-h-full"
        />
      </div>

      <p className="text-gray-700 mb-2">{product.description}</p>
      <p className="text-2xl font-bold text-indigo-600 mb-6">{product.price} €</p>

      <button
        onClick={() =>
          addToCart(
            { id: product._id, title: product.title, price: product.price },
            1
          )
        }
        className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
