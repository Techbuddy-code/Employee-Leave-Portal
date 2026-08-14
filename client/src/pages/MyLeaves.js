import { useState } from "react";
import api from "../services/api";
import Swal from "sweetalert2";
import "./MyLeaves.css";

function MyLeaves() {
  const [email, setEmail] = useState("");
  const [leaves, setLeaves] = useState([]);

  const getLeaves = async () => {
    if (!email) {
      Swal.fire("Error", "Please enter email", "error");
      return;
    }

    try {
      const res = await api.get(`/leaves/employee/${email}`);
      setLeaves(res.data.leaves);
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Error Fetching Leaves",
        "error"
      );
    }
  };

  return (
    <div className="myleave-container">

      <div className="myleave-card">

        <h1>My Leaves</h1>

        <div className="search-box">

          <input
            type="email"
            placeholder="Enter Employee Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={getLeaves}>
            Get Leaves
          </button>

        </div>

        <table>

          <thead>
            <tr>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {leaves.length === 0 ? (

              <tr>
                <td colSpan="5">
                  No Leave Records Found
                </td>
              </tr>

            ) : (

              leaves.map((leave) => (

                <tr key={leave._id}>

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

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default MyLeaves;