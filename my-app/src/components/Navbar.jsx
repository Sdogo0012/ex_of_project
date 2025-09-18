import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { role, logout } = useAuth();

  return (
    <div className="navbar">
      <h1>Inventory System</h1>
      <div>
        <span style={{ textTransform: "capitalize", marginRight: "16px" }}>
          Role: {role}
        </span>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

