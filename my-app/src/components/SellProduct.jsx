import React, { useState } from "react";
import axios from "axios";

const SellProduct = ({ onProductUpdated }) => {
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSell = async (e) => {
    e.preventDefault();
    try {
      // Get current product info
      const productRes = await axios.get(`http://localhost:8000/products/${productId}/`);
      const product = productRes.data;

      if (Number(quantity) > product.stock) {
        alert("Not enough stock!");
        return;
      }

      // Create a sale record (your Sales API)
      await axios.post("http://localhost:8000/sales/", {
        product: productId,
        quantity: Number(quantity),
      });

      setProductId("");
      setQuantity("");
      onProductUpdated(); // refresh product list
    } catch (err) {
      console.log(err);
      alert("Error while selling product");
    }
  };

  return (
    <form onSubmit={handleSell} style={{ marginBottom: "20px" }}>
      <input
        placeholder="Product ID"
        value={productId}
        onChange={(e) => setProductId(e.target.value)}
        required
      />
      <input
        placeholder="Quantity"
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        required
      />
      <button type="submit">Sell Product</button>
    </form>
  );
};

export default SellProduct;
