import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/BuyerViewProducts.css";

function BuyerViewProducts() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
useEffect(() => {
  const storedProducts = JSON.parse(localStorage.getItem("products")) || [];
  setProducts(storedProducts);
}, []);
  
  

  const handleAddToCart = (product) => {
    console.log("Adding product to cart:", product); // Debug log
    
    // Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log("Existing cart:", cart); // Debug log

    // Check if product already in cart by comparing ids
    const existingProductIndex = cart.findIndex((item) => {
      return item.id === product.id;
    });

    console.log("Existing product index:", existingProductIndex); // Debug log

    if (existingProductIndex >= 0) {
      // Increase cartQty by 1
      cart[existingProductIndex].cartQty = (cart[existingProductIndex].cartQty || 1) + 1;
      console.log("Increased quantity for existing product");
    } else {
      // Add new product with cartQty = 1
      const productToAdd = {
        ...product,
        cartQty: 1
      };
      cart.push(productToAdd);
      console.log("Added new product to cart");
    }

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Verify cart was saved
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    console.log("Saved cart:", savedCart); // Debug log
    
    alert("Product added to cart!");
    
    // Dispatch event for cart component
    window.dispatchEvent(new Event('cartUpdated'));
  };

  return (
    <div className="buyer-products-container">
      <div className="top-bar">
        <h2>Available Products</h2>
        <button className="secondary-btn" onClick={() => navigate("/buyer/cart")}>
          Go to Cart
        </button>
      </div>

      {products.length === 0 ? (
        <p className="no-products">No products available.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card glass-card">
              {product.image && <img src={product.image} alt={product.name} className="product-img" />}
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>Category: {product.category}</p>
                <p className="price">₹{product.price}</p>
                <p className="stock">Stock: {product.quantity}</p>
              </div>
              <div className="product-actions">
                <button className="primary-btn" onClick={() => handleAddToCart(product)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BuyerViewProducts;