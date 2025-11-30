import React, { useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

const Table = ({ rowData }) => {
  const gridRef = useRef();
  const [searchText, setSearchText] = useState("");

  const handleSearch = () => {
    if (!gridRef.current) return;

    gridRef.current.api.setQuickFilter(searchText);
  };

  const columnDefs = [
    { headerName: "ID", field: "id", width: 80 },
    { headerName: "First Name", field: "firstName" },
    { headerName: "Last Name", field: "lastName" },
    { headerName: "Email", field: "email" },
    { headerName: "Department", field: "department" },
    { headerName: "Position", field: "position" },
    { headerName: "Location", field: "location" },
    { headerName: "Age", field: "age", width: 80 },
    { headerName: "Salary", field: "salary" },
  ];

  return (
    <>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search employee..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="ag-theme-alpine" style={{ height: 600, width: "100%" }}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          animateRows={true}
        />
      </div>
    </>
  );
};

export default Table;
