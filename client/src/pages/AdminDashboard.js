import { useEffect, useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [leaves, setLeaves] = useState([]);

  const approveLeave = async (id) => {
    try {
      console.log("Approve ID:", id);

      const res = await api.put(`/leaves/approve/${id}`);

      Swal.fire({
  icon: "success",
  title: "Success",
  text: res.data.message,
  timer: 1500,
  showConfirmButton: false,
});

      getLeaves();
    } catch (error) {
      console.log(error);
      console.log(error.response);
      Swal.fire({
  icon: "error",
  title: "Error",
  text: error.response?.data?.message || error.message,
});
    }
  };

  const rejectLeave = async (id) => {
    try {
      console.log("Reject ID:", id);

      const res = await api.put(`/leaves/reject/${id}`);

      Swal.fire({
  icon: "success",
  title: "Success",
  text: res.data.message,
  timer: 1500,
  showConfirmButton: false,
});

      getLeaves();
    } catch (error) {
      console.log(error);
      console.log(error.response);
      Swal.fire({
  icon: "error",
  title: "Error",
  text: error.response?.data?.message || error.message,
});
    }
  };

  const getLeaves = async () => {
    try {
      const res = await api.get('/leaves');
      setLeaves(res.data.leaves || []);
    } catch (error) {
      console.log(error);
      Swal.fire({
  icon: "error",
  title: "Error",
  text: error.response?.data?.message || error.message,
});
    }
  };

  useEffect(() => {
    getLeaves();
  }, []);

  return (
  <div className="admin-container">

    <h1>Admin Dashboard</h1>

    <div className="stats">

      <div className="stat-card blue">
        <h3>Total Requests</h3>
        <h2>{leaves.length}</h2>
      </div>

      <div className="stat-card orange">
        <h3>Pending</h3>
        <h2>{leaves.filter(l => l.status === "Pending").length}</h2>
      </div>

      <div className="stat-card green">
        <h3>Approved</h3>
        <h2>{leaves.filter(l => l.status === "Approved").length}</h2>
      </div>

      <div className="stat-card red">
        <h3>Rejected</h3>
        <h2>{leaves.filter(l => l.status === "Rejected").length}</h2>
      </div>

    </div>

    <table>

      <thead>
        <tr>
          <th>Email</th>
          <th>Leave Type</th>
          <th>From</th>
          <th>To</th>
          <th>Reason</th>
          <th>Status</th>
          <th>Approve</th>
          <th>Reject</th>
        </tr>
      </thead>

      <tbody>

        {leaves.map((leave) => (

          <tr key={leave._id}>

            <td>{leave.employeeEmail}</td>

            <td>{leave.leaveType}</td>

            <td>{leave.fromDate.substring(0,10)}</td>

            <td>{leave.toDate.substring(0,10)}</td>

            <td>{leave.reason}</td>

            <td>
              <span
                className={
                  leave.status === "Approved"
                    ? "approved"
                    : leave.status === "Rejected"
                    ? "rejected"
                    : "pending"
                }
              >
                {leave.status}
              </span>
            </td>

            <td>
              <button
                className="approve-btn"
                onClick={() => approveLeave(leave._id)}
              >
                Approve
              </button>
            </td>

            <td>
              <button
                className="reject-btn"
                onClick={() => rejectLeave(leave._id)}
              >
                Reject
              </button>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>
  );
}

export default AdminDashboard;