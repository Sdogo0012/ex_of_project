import { useState } from "react";
import { Menu } from "lucide-react";

export default function Layout() {
  const [open, setOpen] = useState(true);

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : "closed"}`}>
        <div className="logo">🛒 My System</div>
        <button className="active">Dashboard</button>
        <button>Add Product</button>
        <button>Sell Product</button>
        <button>Product List</button>
      </div>

      {/* Main */}
      <div className="main">
        <div className="header">
          <button className="menu-btn" onClick={() => setOpen(!open)}>
            <Menu size={24} />
          </button>
          <h1>Welcome to the System</h1>
        </div>
        <div className="content">
          <p>Here is your main content area...</p>
        </div>
      </div>
    </div>
  );
}
