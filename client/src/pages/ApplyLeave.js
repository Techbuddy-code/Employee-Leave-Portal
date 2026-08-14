import { useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import {
  FaEnvelope,
  FaCalendarAlt,
  FaClipboardList,
} from "react-icons/fa";
import "./ApplyLeave.css";

function ApplyLeave() {
  const [leave, setLeave] = useState({
    employeeEmail: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    reason: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLeave({
      ...leave,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post("/leaves/apply", leave);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: res.data.message,
        timer: 1500,
        showConfirmButton: false,
      });

      setLeave({
        employeeEmail: "",
        leaveType: "",
        fromDate: "",
        toDate: "",
        reason: "",
      });

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="apply-container">

      <div className="apply-card">

        <h1>Apply Leave</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <FaEnvelope className="icon" />
            <input
              type="email"
              name="employeeEmail"
              placeholder="Employee Email"
              value={leave.employeeEmail}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaClipboardList className="icon" />

            <select
              name="leaveType"
              value={leave.leaveType}
              onChange={handleChange}
              required
            >
              <option value="">Select Leave Type</option>
              <option>Casual Leave</option>
              <option>Sick Leave</option>
              <option>Emergency Leave</option>
              <option>Work From Home</option>
            </select>

          </div>

          <div className="input-group">
            <FaCalendarAlt className="icon" />

            <input
              type="date"
              name="fromDate"
              value={leave.fromDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FaCalendarAlt className="icon" />

            <input
              type="date"
              name="toDate"
              value={leave.toDate}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="reason"
            placeholder="Reason"
            value={leave.reason}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Applying..." : "Apply Leave"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default ApplyLeave;