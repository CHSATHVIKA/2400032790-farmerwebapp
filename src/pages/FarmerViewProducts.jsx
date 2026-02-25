import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/FarmerViewProducts.css";

const FarmerViewProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // Load products from localStorage
  const fetchProducts = () => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const user = JSON.parse(localStorage.getItem("user"));
    const myProducts = storedProducts.filter(
      (product) => String(product.farmerId).trim() === String(user?.email).trim()
    );
    setProducts(myProducts);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = (id) => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const filteredProducts = storedProducts.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(filteredProducts));
    fetchProducts(); // refresh UI
  };

  return (
    <div className="farmer-products-container">
      <div className="top-bar">
        <h2>My Products</h2>
        <button onClick={() => navigate("/farmer/dashboard")} className="secondary-btn">
          Back
        </button>
      </div>

      {products.length === 0 ? (
        <p className="no-products">No products added yet.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card glass-card">
              {product.image && (
                <img src={product.image} alt={product.name} className="product-img" />
              )}
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
                <p className="stock">Stock: {product.quantity}</p>
              </div>
              <div className="product-actions">
                <button
  className="edit-btn"
  onClick={() => navigate(`/farmer/edit-product/${product.id}`)}
>
  Edit
</button>
                
                <button className="delete-btn" onClick={() => handleDelete(product.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmerViewProducts;