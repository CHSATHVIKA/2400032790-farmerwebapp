import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Function to load cart from localStorage
  const loadCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    console.log("Loading cart from localStorage:", storedCart); // Debug log
    setCartItems(storedCart);
  };

  useEffect(() => {
    loadCart();
    
    // Listen for cart updates from other components
    const handleCartUpdate = () => {
      console.log("Cart updated event received"); // Debug log
      loadCart();
    };
    
    window.addEventListener('cartUpdated', handleCartUpdate);
    
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, []);

  // Update localStorage whenever cartItems changes
  useEffect(() => {
    console.log("Saving cart to localStorage:", cartItems); // Debug log
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const incrementQty = (id) => {
    console.log("Incrementing quantity for id:", id); // Debug log
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id 
          ? { ...item, cartQty: (item.cartQty || 1) + 1 } 
          : item
      )
    );
  };

  const decrementQty = (id) => {
    console.log("Decrementing quantity for id:", id); // Debug log
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, cartQty: Math.max((item.cartQty || 1) - 1, 1) }
          : item
      )
    );
  };

  const deleteItem = (id) => {
    console.log("Deleting item with id:", id); // Debug log
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Cart is empty!");
      return;
    }
    alert("Checkout successful! All done.");
    setCartItems([]);
  };

  // Calculate grand total
  const grandTotal = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    const quantity = item.cartQty || 1;
    return sum + (price * quantity);
  }, 0);

  return (
    <div className="cart-container">
      <div className="top-bar">
        <h2>Your Cart</h2>
        <button
          className="secondary-btn"
          onClick={() => navigate("/buyer/view-products")}
        >
          Back to Products
        </button>
      </div>

      {cartItems.length === 0 ? (
        <p className="no-cart-items">Cart is empty</p>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-card glass-card">
                {item.image && (
                  <img src={item.image} alt={item.name} className="cart-img" />
                )}
                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>Price: ₹{item.price}</p>
                  <div className="quantity-control">
                    <button onClick={() => decrementQty(item.id)}>-</button>
                    <span>{item.cartQty || 1}</span>
                    <button onClick={() => incrementQty(item.id)}>+</button>
                  </div>
                  <p>Total: ₹{(item.price * (item.cartQty || 1)).toFixed(2)}</p>
                </div>
                <button className="delete-btn" onClick={() => deleteItem(item.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Grand Total: ₹{grandTotal.toFixed(2)}</h3>
            <button className="primary-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;