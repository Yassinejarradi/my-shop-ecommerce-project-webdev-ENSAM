// frontend/src/pages/Home.jsx
import React, { useEffect, useMemo, useState } from "react";
import client from "../api/client";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import Pagination from "../components/Pagination";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(null);

  // Pagination
  const [page, setPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
    client.get("/products").then((res) => {
      setProducts(res.data || []);
      // derive categories from products
      const cats = Array.from(new Set((res.data || []).map((p) => p.category || "General")));
      setCategories(cats);
    }).catch((err) => {
      console.error("Failed fetch products", err);
    });
  }, []);

  // filtered products
  const filtered = useMemo(() => {
    let out = products.slice();
    if (search) {
      const s = search.toLowerCase();
      out = out.filter(p => (p.title || "").toLowerCase().includes(s) || (p.description || "").toLowerCase().includes(s));
    }
    if (category) {
      out = out.filter(p => (p.category || "General") === category);
    }
    return out;
  }, [products, search, category]);

  // pagination slice
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  useEffect(() => { if (page > totalPages) setPage(1); }, [totalPages]);

  const pageItems = useMemo(() => {
    const start = (page - 1) * perPage;
    return filtered.slice(start, start + perPage);
  }, [filtered, page]);

  return (
    <>
      <Navbar
        onOpenCart={() => setCartOpen(true)}
        onSearch={() => {}}
        searchValue={search}
        setSearchValue={setSearch}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex gap-6">
        <Sidebar
          categories={categories}
          onSelectCategory={(c) => { setCategory(c); setPage(1); }}
          selectedCategory={category}
        />

        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold">Products</h1>
            <div className="text-sm text-gray-600">{filtered.length} products</div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {pageItems.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>

          <Pagination page={page} setPage={setPage} totalPages={totalPages} />
        </main>
      </div>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
