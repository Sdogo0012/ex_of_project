import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate(); // 👈 kwa redirect

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // hapa utaweka request ya API yako ya backend (mfano Django)
    console.log("Login data:", formData);

    // kwa sasa tuseme login imefanikiwa 👇
    navigate("/products"); // redirect kwenda products page
  };

  return (
    <div style={{ margin: "30px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />
        <br /><br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />
        <br /><br />
        <button type="submit">Login</button>
      </form>

      {/* 👇 Link kwenda Register */}
      <p style={{ marginTop: "15px" }}>
        Don’t have an account?{" "}
        <Link to="/">Register here</Link>
      </p>
    </div>
  );
}

export default LoginPage;
