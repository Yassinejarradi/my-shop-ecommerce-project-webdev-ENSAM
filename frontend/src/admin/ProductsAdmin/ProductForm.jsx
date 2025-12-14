// frontend/src/admin/ProductsAdmin/ProductForm.jsx
import React, { useEffect, useState } from "react";
import client from "../../api/client";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams(); // undefined = création, valeur = édition
  const navigate = useNavigate();

  const [values, setValues] = useState({
    title: "",
    description: "",
    price: "",
    stock: "",
    image: ""
  });

  const [loading, setLoading] = useState(false);

  // Charger produit si mode édition
  useEffect(() => {
    if (!id) return; // mode création
    client.get(`/products/${id}`).then((res) => {
      setValues({
        title: res.data.title,
        description: res.data.description,
        price: res.data.price,
        stock: res.data.stock,
        image: res.data.image || ""
      });
    });
  }, [id]);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      if (id) {
        // EDIT
        await client.put(`/products/${id}`, values);
      } else {
        // CREATE
        await client.post("/products", values);
      }
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l’enregistrement du produit.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 shadow rounded">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Modifier le produit" : "Ajouter un produit"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block font-medium mb-1">Titre</label>
          <input
            name="title"
            value={values.title}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
            placeholder="Nom du produit"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={values.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            rows="3"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Prix (€)</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={values.price}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
            placeholder="39.99"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Stock</label>
          <input
            type="number"
            name="stock"
            value={values.stock}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2"
            placeholder="20"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Image URL (optionnel)</label>
          <input
            name="image"
            value={values.image}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="https://example.com/photo.jpg"
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded mt-4"
        >
          {loading ? "Enregistrement..." : "Enregistrer"}
        </button>

      </form>
    </div>
  );
}
