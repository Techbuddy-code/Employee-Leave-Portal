import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";
import Swal from "sweetalert2";
import { FaUser,FaEnvelope,FaLock,FaEye,FaEyeSlash,} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "aman",
    email: "aman@gmail.com",
    password: "123456",
    role: "employee",
  });
  const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);

    const res = await api.post("/employees/register", formData);

    Swal.fire({
      icon: "success",
      title: "Registration Successful",
      text: res.data.message,
      timer: 1500,
      showConfirmButton: false,
    });

    navigate("/");
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Registration Failed",
      text: error.response?.data?.message || "Registration Failed",
    });
  } finally {
    setLoading(false);
  }
};

    

  return (
  <div className="register-container">
    <div className="register-card">

      <h1>Employee Leave Portal</h1>
      <p className="subtitle">Create Your Account 🚀</p>

      <form onSubmit={handleRegister}>

        <div className="input-group">
          <FaUser className="icon" />
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-group">
          <FaLock className="icon" />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>

        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

      </form>

    </div>
  </div>
);
}

export default Register;