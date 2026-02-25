import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AddProduct.css";

const AddProduct = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const initialState = {
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    image: ""
  };

  const [product, setProduct] = useState(initialState);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProduct((prev) => ({
        ...prev,
        image: reader.result
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("User not logged in.");
      return;
    }

    const existingProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      ...product,
      id: Date.now(),
      price: Number(product.price),
      quantity: Number(product.quantity),
      farmerId: user.email,
      createdAt: new Date().toISOString()
    };

    localStorage.setItem(
      "products",
      JSON.stringify([...existingProducts, newProduct])
    );

    alert("Product Added Successfully!");

    // Clear Form Properly
    setProduct(initialState);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="add-product-container">
      <div className="add-product-card">
        <div className="top-bar">
          <h2>Add New Product</h2>
          <button
            onClick={() => navigate("/farmer/dashboard")}
            className="secondary-btn"
          >
            Back
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains">Grains</option>
            <option value="Dairy">Dairy</option>
            <option value="Poultry">Poultry</option>
            <option value="Organic">Organic</option>
            <option value="Herbs">Herbs</option>
          </select>

          <div className="row">
            <input
              type="number"
              name="price"
              placeholder="Price (₹)"
              value={product.price}
              onChange={handleChange}
              min="1"
              required
            />

            <input
              type="number"
              name="quantity"
              placeholder="Stock Quantity"
              value={product.quantity}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <textarea
            name="description"
            placeholder="Product Description"
            value={product.description}
            onChange={handleChange}
          />

          <label className="custom-file-upload">
            Upload Product Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              ref={fileInputRef}
              hidden
            />
          </label>

          {product.image && (
            <div className="image-preview">
              <img src={product.image} alt="Preview" />
            </div>
          )}

          <button type="submit" className="primary-btn">
            Add Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;