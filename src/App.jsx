import React, { useState } from "react";
import "./App.css";
import { employees } from "./data";
import EmployeeTable from "./EmployeeTable";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(employees);

  const handleSearch = () => {
    const term = searchTerm.toLowerCase();
    const result = employees.filter((emp) =>
      `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(term)
    );
    setFilteredData(result);
  };

  const handleClear = () => {
    setSearchTerm("");
    setFilteredData(employees);
  };

  return (
    <div className="container">
      <h1>📊 Company Employee Dashboard</h1>

      <div className="card-container">
        <div className="card">
          <h2>{employees.length}</h2>
          <p>Total Employees</p>
        </div>

        <div className="card">
          <h2>{employees.filter((e) => e.department === "Engineering").length}</h2>
          <p>Engineering Dept</p>
        </div>

        <div className="card">
          <h2>{employees.filter((e) => e.performanceRating >= 4.5).length}</h2>
          <p>Top Performers</p>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search by employee name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>

        <button className="clear-btn" onClick={handleClear}>
          Clear
        </button>
      </div>

      <EmployeeTable data={filteredData} />
    </div>
  );
}

export default App;
