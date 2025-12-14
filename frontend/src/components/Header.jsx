import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

export default function Header(){
  const { cart } = useCart()
  const itemCount = cart.reduce((s, p) => s + p.qty, 0)
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">MyShop</Link>
        <nav className="space-x-4">
          <Link to="/cart" className="relative">
            Cart
            {itemCount > 0 && <span className="ml-2 bg-indigo-600 text-white rounded-full px-2 text-sm">{itemCount}</span>}
          </Link>
          <Link to="/admin/products" className="ml-4">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
