
import React, { useState } from "react";
import "./Attendance.css";

function Attendance() {

  const [students, setStudents] = useState([
    { id: 1, name: "Kalaivani", department: "B.Sc CS", status: "Absent" },
    { id: 2, name: "Priya", department: "B.Sc CS", status: "Absent" },
    { id: 3, name: "Swathi", department: "B.Sc IT", status: "Absent" },
    { id: 4, name: "Nisha", department: "B.Sc CS", status: "Absent" },
    { id: 5, name: "Divya", department: "B.Sc IT", status: "Absent" }
  ]);

  const markAttendance = (id, status) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, status: status }
          : student
      )
    );
  };

  const presentCount = students.filter(
    (student) => student.status === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => student.status === "Absent"
  ).length;

  return (
    <div className="attendance-container">

      <h1>Student Attendance Tracker</h1>
      <p className="attendance-subtitle">
        Manage daily student attendance
      </p>

      <div className="attendance-summary">

        <div className="summary-card total">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>

        <div className="summary-card present">
          <h3>Present</h3>
          <h2>{presentCount}</h2>
        </div>

        <div className="summary-card absent">
          <h3>Absent</h3>
          <h2>{absentCount}</h2>
        </div>

      </div>

      <div className="attendance-table">

        <h2>Attendance List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student Name</th>
              <th>Department</th>
              <th>Status</th>
              <th>Mark Attendance</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>

                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>

                <td>
                  <span
                    className={
                      student.status === "Present"
                        ? "status-present"
                        : "status-absent"
                    }
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <button
                    className="present-btn"
                    onClick={() =>
                      markAttendance(student.id, "Present")
                    }
                  >
                    Present
                  </button>

                  <button
                    className="absent-btn"
                    onClick={() =>
                      markAttendance(student.id, "Absent")
                    }
                  >
                    Absent
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <div className="attendance-footer">
        Attendance Percentage: {
          ((presentCount / students.length) * 100).toFixed(1)
        }%
      </div>

    </div>
  );
}

export default Attendance;
