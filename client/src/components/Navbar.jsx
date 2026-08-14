import { FaBell, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <div className="navbar">

      <div className="navbar-left">
        <h2>Employee Leave Portal</h2>
      </div>

      <div className="navbar-right">

        <div className="notification">
          <FaBell />
          <span className="badge">3</span>
        </div>

        <div className="user-info">
          <FaUserCircle className="avatar" />
          <span>Welcome, Employee</span>
        </div>

      </div>

    </div>
  );
}

export default Navbar;