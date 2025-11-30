import React from "react";

const EmployeeTable = ({ data }) => {
  if (!data.length) {
    return <p style={{ marginTop: "20px" }}>No employees found.</p>;
  }

  return (
    <table className="emp-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Position</th>
          <th>Location</th>
          <th>Salary</th>
          <th>Rating</th>
        </tr>
      </thead>

      <tbody>
        {data.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.id}</td>
            <td>{emp.firstName} {emp.lastName}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.position}</td>
            <td>{emp.location}</td>
            <td>${emp.salary.toLocaleString()}</td>
            <td>{emp.performanceRating}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EmployeeTable;
