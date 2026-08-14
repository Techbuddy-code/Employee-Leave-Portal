import { Link, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaCalendarPlus,
  FaClipboardList,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">

      <h2 className="logo">
        Leave Portal
      </h2>

      <ul>

        <li>
          <Link to="/employee">
            <FaHome /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/employee/apply">
            <FaCalendarPlus /> Apply Leave
          </Link>
        </li>

        <li>
          <Link to="/employee/myleaves">
    
                  <FaClipboardList /> My Leaves
          </Link>
        </li>

        <li>
          <Link to="/profile">
            <FaUserCircle /> Profile
          </Link>
        </li>

        <li onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;