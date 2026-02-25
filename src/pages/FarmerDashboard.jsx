import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/FarmerDashboard.css";

function FarmerDashboard() {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeProducts, setActiveProducts] = useState(0);
  const [products, setProducts] = useState([]); // Added: Track products state

  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  console.log("Dashboard Loaded");
  const user = JSON.parse(localStorage.getItem("user"));

  const firstLetter = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "F";

  // Load products and count
  useEffect(() => {
    const loadedProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts(loadedProducts);
    setActiveProducts(loadedProducts.length);
  }, [location]);

  // Delete product handler [web:21][web:22]
  const handleDeleteProduct = (productId) => {
    const updatedProducts = products.filter((product) => product.id !== productId);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
    setActiveProducts(updatedProducts.length);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/"); // GO TO LANDING PAGE
  };

  return (
    <div className="farmer-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">🌾 Farmer Dashboard</h2>

        <div className="profile-section" ref={dropdownRef}>
          <div
            className="profile-circle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {firstLetter}
          </div>
          <div className="profile-section">
            <div
              className="profile-icon"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              👤
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu">
                <button onClick={() => navigate("/farmer/profile")}>
                  My Profile
                </button>

                <button onClick={() => navigate("/add-product")}>
                  Add Product
                </button>

                <button onClick={() => navigate("/farmer/products")}>
                  My Products
                </button>

                <button onClick={() => navigate("/farmer/orders")}>
                  Orders
                </button>

                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* WELCOME */}
      <section className="welcome-section">
        <h1>
          Welcome Back,{" "}
          <span className="highlight-name">
            {user?.fullName || "Farmer"}
          </span>
        </h1>
        <p>Manage your products and track your performance.</p>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stat-card">
          <h3>Active Products</h3>
          <p>{activeProducts}</p>
        </div>

        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p>0</p>
        </div>

        <div className="stat-card">
          <h3>Total Earnings</h3>
          <p>₹0</p>
        </div>
      </section>

      {/* ACTIONS */}
      <section className="action-section">
        <button
          className="primary-action"
          onClick={() => navigate("/farmer/add-product")}
        >
          + Add New Product
        </button>

        <div className="secondary-actions">
          <button onClick={() => navigate("/farmer/view-products")}>
            View Products
          </button>

          <button onClick={() => navigate("/farmer/orders")}>
            View Orders
          </button>
        </div>
      </section>

      {/* NEW: PRODUCTS LIST WITH DELETE */}
      {products.length > 0 && (
        <section className="products-list-section">
          <h2>Recent Products</h2>
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-item">
                <div className="product-info">
                  <h4>{product.name || 'Unnamed Product'}</h4>
                  <p>{product.type || 'Vegetable/Fruit'}</p>
                  <p>₹{product.price || 0}</p>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default FarmerDashboard;
