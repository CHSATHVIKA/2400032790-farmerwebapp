import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "",
    location: "",
    experience: "",
    businessName: "",
    businessLocation: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    const { fullName, email, phone, password, confirmPassword, role } = formData;

    if (!fullName || !email || !phone || !password || !confirmPassword || !role) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setStep(2);
  };
const handleRegister = () => {
  if (formData.role === "farmer") {
    if (!formData.location || !formData.experience) {
      alert("Please fill farmer details");
      return;
    }
  }

  if (formData.role === "buyer") {
    if (!formData.businessName || !formData.businessLocation) {
      alert("Please fill buyer details");
      return;
    }
  }

  const newUser = {
    fullName: formData.fullName,
    email: formData.email,
    password: formData.password,
    role: formData.role,
  };

  localStorage.setItem("user", JSON.stringify(newUser));

  if (formData.role === "farmer") {
    navigate("/farmer/dashboard");
  } else {
    navigate("/buyer/dashboard");
  }
};


  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} />
            <input type="email" name="email" placeholder="Email" onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" onChange={handleChange} />
            <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

            <select name="role" onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="farmer">Farmer</option>
              <option value="buyer">Buyer</option>
            </select>

            <button className="primary-btn" onClick={handleNext}>
              Next
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            {formData.role === "farmer" && (
              <>
                <input type="text" name="location" placeholder="Farm Location" onChange={handleChange} />
                <input type="number" name="experience" placeholder="Years of Experience" onChange={handleChange} />
              </>
            )}

            {formData.role === "buyer" && (
              <>
                <input type="text" name="businessName" placeholder="Business Name" onChange={handleChange} />
                <input type="text" name="businessLocation" placeholder="Business Location" onChange={handleChange} />
              </>
            )}
            <br /
            >

            <div className="button-group">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setStep(1)}
              >
                Back
              </button>
<br />
<br />
              <button
                type="button"
                className="primary-btn"
                onClick={handleRegister}
              >
                Register
              </button>
            </div>
          </>
        )}

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;