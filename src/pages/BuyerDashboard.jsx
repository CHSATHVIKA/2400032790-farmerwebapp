import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Buyerdashboard.css";

function BuyerDashboard() {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [ordersCount, setOrdersCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  useEffect(() => {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    setOrdersCount(orders.length);
    setCartCount(cart.length);

    const total = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0);
    setTotalSpent(total);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="buyer-container">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Buyer Dashboard</h2>

        <div className="profile-section">
          <div
            className="profile-circle"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            B
          </div>

          {dropdownOpen && (
            <div className="dropdown">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item">Settings</div>
              <div className="dropdown-item">Help</div>
              <div className="dropdown-divider"></div>
              <div
                className="dropdown-item logout"
                onClick={handleLogout}
              >
                Logout
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Welcome Section */}
      <section className="welcome-section">
        <h1>
          Welcome, <span className="highlight-name">Buyer</span>
        </h1>
        <p>Browse products, place orders, and track your purchases.</p>
      </section>

      {/* Quick Actions */}
      <section className="action-section">
        <button  className="primary-action" onClick={() => navigate("/buyer/view-products")}>
  Browse Products
</button>
        

        <div className="secondary-actions">
          <button onClick={() => navigate("/buyer/orders")}>
            My Orders ({ordersCount})
          </button>
<button onClick={() => navigate("/buyer/cart")}>
  Go to Cart
</button>
         

          <button>Profile</button>
          <button>Support</button>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{ordersCount}</p>
        </div>

        <div className="stat-card">
          <h3>Total Spent</h3>
          <p>₹{totalSpent}</p>
        </div>

        <div className="stat-card">
          <h3>Items in Cart</h3>
          <p>{cartCount}</p>
        </div>
      </section>

      {/* Recent Activity */}
      <section className="recent-activity">
        <h3>Recent Activity</h3>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Product</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Coming Soon</td>
              <td>Coming Soon</td>
              <td>Coming Soon</td>
            </tr>
          </tbody>
        </table>
      </section>

      <footer>
        <p>© 2026 AgriConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default BuyerDashboard;