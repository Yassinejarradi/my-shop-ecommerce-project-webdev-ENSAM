// frontend/src/components/CartDrawer.jsx
import React from "react";
import { useCart } from "../contexts/CartContext";
import { Link } from "react-router-dom";

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
<div className={`${open ? "fixed inset-0 z-50" : "hidden"}`}>
      <div className={`absolute inset-0 bg-black/40`} onClick={onClose} />
      <aside className={`absolute right-0 top-0 h-full w-96 bg-white shadow-xl transform ${open ? "translate-x-0" : "translate-x-full"} transition-transform`}>
        <div className="p-4 flex items-center justify-between border-b">
          <h2 className="text-lg font-bold">Your cart</h2>
          <button onClick={onClose} className="text-gray-600">Close</button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto" style={{ maxHeight: "calc(100% - 160px)" }}>
          {cart.length === 0 && <div className="text-gray-600">Your cart is empty</div>}
          {cart.map((item) => (
            <div key={item.id} className="flex items-start justify-between">
              <div>
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-gray-600">Qty: {item.qty}</div>
                <div className="text-sm text-indigo-600 font-bold">{(item.price * item.qty).toFixed(2)} €</div>
              </div>
              <div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <div className="flex justify-between font-semibold mb-4">
            <span>Total</span>
            <span>{total.toFixed(2)} €</span>
          </div>

          <div className="space-y-2">
            <Link to="/checkout" onClick={onClose} className="block w-full text-center bg-indigo-600 text-white py-2 rounded">
              Checkout
            </Link>
            <button onClick={clearCart} className="w-full border py-2 rounded">Clear cart</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
