// frontend/src/pages/Dashboard.jsx
import React from "react";
import ProductList from "../components/ProductList";

export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <ProductList /> {/* Hapa inakuja list ya products */}
    </div>
  );
}
