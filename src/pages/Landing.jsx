import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";
import "../styles/index.css";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">AgriConnect</h2>
        <div>
          <button
            className="nav-btn"
            onClick={() => navigate("/login")}
          >
            Explore
          </button>
          <button
            className="nav-btn register"
            onClick={() => navigate("/register")}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero">
        <h1>
          Transforming Agriculture Through
          <span> Digital Market Access</span>
        </h1>

        <p>
          Empowering farmers to sell value-added products directly to buyers,
          ensuring transparency, better pricing, and sustainable growth.
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/register")}>
            Register
          </button>

          <button
            className="outline"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <h3>Fair Pricing</h3>
          <p>Direct farmer-to-buyer transactions with no middlemen.</p>
        </div>

        <div className="feature-card">
          <h3>Secure Payments</h3>
          <p>Reliable digital payments with complete transparency.</p>
        </div>

        <div className="feature-card">
          <h3>Market Expansion</h3>
          <p>Reach national and global buyers easily.</p>
        </div>
      </div>

    </div>
  );
}

export default Landing;