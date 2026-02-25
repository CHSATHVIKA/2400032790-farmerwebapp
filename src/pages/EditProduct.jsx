import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/EditProduct.css";

const EditProduct = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // get product ID from URL
  const fileInputRef = useRef(null);

  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    description: "",
    image: ""
  });

  // Load product from localStorage
  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const existingProduct = storedProducts.find((p) => p.id === Number(id));
    if (existingProduct) {
      setProduct(existingProduct);
    } else {
      alert("Product not found!");
      navigate("/farmer/view-products");
    }
  }, [id, navigate]);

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
      setProduct((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
    const updatedProducts = storedProducts.map((p) =>
      p.id === product.id ? { ...product, price: Number(product.price), quantity: Number(product.quantity) } : p
    );
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    alert("Product updated successfully!");
    navigate("/farmer/view-products");
  };

  return (
    <div className="edit-product-container">
      <div className="edit-product-card">
        <div className="top-bar">
          <h2>Edit Product</h2>
          <button onClick={() => navigate("/farmer/view-products")} className="secondary-btn">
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
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;