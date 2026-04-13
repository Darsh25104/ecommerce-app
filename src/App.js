import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Login from "./components/Login";
import Register from "./components/Register";
import UploadProduct from "./components/UploadProduct";

import { CartProvider } from "./context/CartContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";

// ✅ Navbar shown on every page
function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px 20px", background: "#282c34", display: "flex", gap: "15px", alignItems: "center" }}>
      <Link to="/" style={{ color: "white" }}>🏠 Home</Link>
      <Link to="/cart" style={{ color: "white" }}>🛒 Cart</Link>
      <Link to="/upload" style={{ color: "white" }}>📤 Upload Product</Link>

      {user ? (
        <>
          <span style={{ color: "#61dafb", marginLeft: "auto" }}>👋 {user.name}</span>
          <button onClick={logout} style={{ marginLeft: "10px", padding: "5px 10px" }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{ color: "white", marginLeft: "auto" }}>Login</Link>
          <Link to="/register" style={{ color: "white" }}>Register</Link>
        </>
      )}
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/upload" element={<UploadProduct />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;