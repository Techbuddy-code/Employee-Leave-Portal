import { useNavigate } from "react-router-dom";
import "./EmployeeDashboard.css";
import Sidebar from "../components/Sidebar";


function EmployeeDashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <Sidebar />
      

      <div className="dashboard-header">
        
      </div>

      <h2>Welcome Employee 👋</h2>

      <div className="card-container">

        <div className="card blue">
          <h3>Total Leaves</h3>
          <h1>12</h1>
        </div>

        <div className="card orange">
          <h3>Pending</h3>
          <h1>3</h1>
        </div>

        <div className="card green">
          <h3>Approved</h3>
          <h1>7</h1>
        </div>

        <div className="card red">
          <h3>Rejected</h3>
          <h1>2</h1>
        </div>

      </div>

      <div className="button-group">

        <button
          onClick={() =>navigate("/employee/apply")}
        >
          Apply Leave
        </button>

        <button
          onClick={() =>navigate("/employee/myleaves")}
        >
          My Leaves
        </button>

      </div>

    </div>
  );
}

export default EmployeeDashboard;