import React, { useState, useEffect } from "react";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [sellProductId, setSellProductId] = useState("");
  const [sellQuantity, setSellQuantity] = useState("");

  const API_URL = "http://127.0.0.1:8000/api"; // 👈 base URL ya backend yako

  // 🔹 Fetch products kutoka backend
  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_URL}/products/`);
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔹 Add product mpya
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/products/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price, stock }),
      });

      if (res.ok) {
        setName("");
        setPrice("");
        setStock("");
        fetchProducts(); // refresh list
      } else {
        const errorData = await res.json();
        console.error("Failed to add product:", errorData);
      }
    } catch (err) {
      console.error("Error adding product:", err);
    }
  };

  // 🔹 Sell product
  const handleSellProduct = async (e) => {
    e.preventDefault();
    if (!sellProductId || !sellQuantity) return;

    try {
      const res = await fetch(`${API_URL}/sales/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product: sellProductId, quantity: sellQuantity }),
      });

      if (res.ok) {
        setSellProductId("");
        setSellQuantity("");
        fetchProducts(); // refresh list
      } else {
        const errorData = await res.json();
        console.error("Failed to sell product:", errorData);
      }
    } catch (err) {
      console.error("Error selling product:", err);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Inventory Management - Products</h1>

      {/* Form ya kuadd product */}
      <form onSubmit={handleAddProduct} className="mb-6 space-y-2">
        <h2 className="text-lg font-semibold">Add Product</h2>
        <input
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </form>

      {/* Form ya kuuza product */}
      <form onSubmit={handleSellProduct} className="mb-6 space-y-2">
        <h2 className="text-lg font-semibold">Sell Product</h2>
        <select
          value={sellProductId}
          onChange={(e) => setSellProductId(e.target.value)}
          className="border p-2 w-full"
          required
        >
          <option value="">-- Select Product --</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (Stock: {p.stock})
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Quantity"
          value={sellQuantity}
          onChange={(e) => setSellQuantity(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Sell Product
        </button>
      </form>

      {/* List ya products */}
      <h2 className="text-lg font-semibold mb-2">Product List</h2>
      <table className="w-full border-collapse border border-gray-400">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Price ($)</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Sold</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.price}</td>
                <td className="border p-2">{p.stock}</td>
                <td className="border p-2">{p.sold}</td>
                <td
                  className={`border p-2 ${
                    p.status === "Out of Stock"
                      ? "text-red-600"
                      : p.status === "Low Stock"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}
                >
                  {p.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No products available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsPage;
