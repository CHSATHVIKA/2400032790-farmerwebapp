import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/FarmerProfile.css";

function FarmerProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const products = JSON.parse(localStorage.getItem("products")) || [];

    setUser(storedUser);
    setProductCount(products.length);
  }, []);

  if (!user) {
    return (
      <div className="profile-container">
        <h2>User not found</h2>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2 className="profile-title">👤 Farmer Profile</h2>

        <div className="profile-details">
          <div className="detail-item">
            <span>Full Name</span>
            <p>{user.fullName}</p>
          </div>

          <div className="detail-item">
            <span>Email</span>
            <p>{user.email}</p>
          </div>

          <div className="detail-item">
            <span>Phone</span>
            <p>{user.phone}</p>
          </div>

          <div className="detail-item">
            <span>Role</span>
            <p>{user.role}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-box">
            <h3>Active Products</h3>
            <p>{productCount}</p>
          </div>

          <div className="stat-box">
            <h3>Total Earnings</h3>
            <p>₹0</p>
          </div>
        </div>

        <div className="profile-actions">
          <button
            className="secondary-btn"
            onClick={() => navigate("/farmer/dashboard")}
          >
            ← Back to Dashboard
          </button>

          <button className="primary-btn">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default FarmerProfile;