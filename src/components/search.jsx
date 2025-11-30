import React from "react";

export default function Search({ searchText, setSearchText, onSearch }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Enter name"
        style={{ padding: "10px", fontSize: "16px", width: "250px" }}
      />
      <button
        onClick={onSearch}
        style={{ padding: "10px 20px", marginLeft: "10px", fontSize: "16px" }}
      >
        Search
      </button>
    </div>
  );
}
