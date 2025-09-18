import React, { useState } from "react";
import { FaPlus, FaList, FaTable } from "react-icons/fa";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
import ProductTable from "./ProductTable";

export default function ProductPage() {
  const [activeTab, setActiveTab] = useState("form");
  const [products, setProducts] = useState([]);
  const [refresh, setRefresh] = useState(0);

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
    setRefresh(refresh + 1);
  };

  const sellProduct = (code) => {
    setProducts(
      products.map((p) =>
        p.code === code ? { ...p, qty: p.qty - 1 } : p
      )
    );
  };

  const buyProduct = (code) => {
    setProducts(
      products.map((p) =>
        p.code === code ? { ...p, qty: Number(p.qty) + 1 } : p
      )
    );
  };

  const deleteProduct = (code) => {
    setProducts(products.filter((p) => p.code !== code));
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2 className="logo">Inventory</h2>
        <button
          className={activeTab === "form" ? "active" : ""}
          onClick={() => setActiveTab("form")}
        >
          <FaPlus /> Add Product
        </button>
        <button
          className={activeTab === "list" ? "active" : ""}
          onClick={() => setActiveTab("list")}
        >
          <FaList /> Product List
        </button>
        <button
          className={activeTab === "table" ? "active" : ""}
          onClick={() => setActiveTab("table")}
        >
          <FaTable /> Product Table
        </button>
      </aside>
      <main className="main">
        <header className="header">
          <h1>Product Management</h1>
          <div className="user-info">👤 Admin</div>
        </header>
        <div className="content">
          {activeTab === "form" && <ProductForm addProduct={addProduct} />}
          {activeTab === "list" && <ProductList refresh={refresh} />}
          {activeTab === "table" && (
            <ProductTable
              products={products}
              sellProduct={sellProduct}
              buyProduct={buyProduct}
              deleteProduct={deleteProduct}
            />
          )}
        </div>
      </main>
    </div>
  );
}
