// frontend/src/components/Sidebar.jsx
import React from "react";

export default function Sidebar({ categories = [], onSelectCategory, selectedCategory }) {
  return (
    <aside className="w-64 hidden lg:block">
      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-semibold mb-3">Categories</h3>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => onSelectCategory(null)}
              className={`w-full text-left ${selectedCategory === null ? "font-bold text-indigo-600" : "text-gray-700"}`}
            >
              All
            </button>
          </li>
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => onSelectCategory(c)}
                className={`w-full text-left ${selectedCategory === c ? "font-bold text-indigo-600" : "text-gray-700"}`}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 p-4 bg-white rounded shadow">
        <h3 className="font-semibold mb-2">Quick filters</h3>
        <div className="space-y-2">
          <button className="w-full text-left text-gray-700">In stock</button>
          <button className="w-full text-left text-gray-700">Price &lt; 50€</button>
          <button className="w-full text-left text-gray-700">Price &lt; 100€</button>
        </div>
      </div>
    </aside>
  );
}
