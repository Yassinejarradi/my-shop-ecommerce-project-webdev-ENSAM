// frontend/src/pages/Checkout.jsx
import React from "react";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleCheckout() {
    alert("Order placed successfully! (Fake checkout)");
    clearCart();
    navigate("/");
  }

  if (cart.length === 0)
    return <div className="text-xl">Your cart is empty.</div>;

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b py-2"
          >
            <div>
              <p className="font-semibold">{item.title}</p>
              <p className="text-gray-600">
                {item.qty} × {item.price} €
              </p>
            </div>
            <p className="text-indigo-600 font-bold">
              {(item.qty * item.price).toFixed(2)} €
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 text-xl font-bold">
        Total: {total.toFixed(2)} €
      </div>

      <button
        onClick={handleCheckout}
        className="mt-6 w-full bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
      >
        Confirm Order
      </button>
    </div>
  );
}
