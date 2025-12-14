// frontend/src/pages/Cart.jsx
import React from "react";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  if (cart.length === 0)
    return <div className="text-2xl">Your cart is empty.</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 bg-white shadow rounded"
          >
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-gray-600">Qty: {item.qty}</p>
              <p className="text-indigo-600 font-bold">{item.price} €</p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={clearCart}
        className="mt-6 bg-red-600 text-white px-4 py-2 rounded"
      >
        Clear cart
      </button>
    </div>
  );
}
