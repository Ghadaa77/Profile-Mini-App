import React, { useState } from "react";

const roles = [
  "Software Developer",
  "Mechanical Technician",
  "Designer",
  "Scientist",
  "Marketing Specialist",
];

function RoleSelection({ onSelect }) {
  const [selectedRoles, setSelectedRoles] = useState([]);

  const handleRoleChange = (role) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter((r) => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  const handleSubmit = () => {
    onSelect(selectedRoles);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>
        <span role="img" aria-label="tools">
          🛠️
        </span>{" "}
        Select Your Career Role:
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "auto auto",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px 20px",
          margin: "20px",
        }}
      >
        {roles.map((role) => (
          <div key={role} style={{ display: "flex", alignItems: "center" }}>
            <input
              type="checkbox"
              checked={selectedRoles.includes(role)}
              onChange={() => handleRoleChange(role)}
              style={{ marginRight: "10px" }}
            />
            <label style={{ fontSize: "16px" }}>{role}</label>
          </div>
        ))}
      </div>
      <button
        onClick={handleSubmit}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Confirm Roles
      </button>
    </div>
  );
}

export default RoleSelection;
