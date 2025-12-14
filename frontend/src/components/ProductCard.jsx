// frontend/src/components/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

const img = product.image && product.image.length > 5 ? product.image : "https://via.placeholder.com/600x400?text=No+Image";

  return (
    <div className="bg-white rounded shadow overflow-hidden flex flex-col">
      <div className="h-48 bg-gray-100 flex items-center justify-center">
        <img src={img} alt={product.title} className="max-h-full object-contain" />
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/product/${product._id}`} className="font-semibold text-lg hover:text-indigo-600">
          {product.title}
        </Link>

        <p className="text-gray-600 mt-2 flex-1">{product.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <div>
            <div className="text-indigo-600 font-bold">{product.price} €</div>
            <div className="text-xs text-gray-500">Stock: {product.stock}</div>
          </div>

          <div>
            <button
              onClick={() => addToCart({ id: product._id, title: product.title, price: product.price }, 1)}
              className="bg-indigo-600 text-white px-3 py-2 rounded hover:bg-indigo-700"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
