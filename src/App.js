import React, { useState } from "react";
import UserForm from "./components/UserForm";
import RoleSelection from "./components/RoleSelection";
import "./index.css";

function App() {
  const [userData, setUserData] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState([]);

  const handleUserSubmit = (data) => {
    setUserData(data);
  };

  const handleRoleSubmit = (roles) => {
    setSelectedRoles(roles);
  };

  return (
    <div className="container">
      <h1>Talent Profile Mini-App 🚀</h1>

      {!userData ? (
        <UserForm onSubmit={handleUserSubmit} />
      ) : !selectedRoles.length ? (
        <RoleSelection onSelect={handleRoleSubmit} />
      ) : (
        <div className="profile-card">
          <h2>🎉 Profile Created!</h2>
          <p><strong>First Name:</strong> {userData.firstName}</p>
          <p><strong>Last Name:</strong> {userData.lastName}</p>
          <p><strong>Age:</strong> {userData.age}</p>
          <p><strong>Interests:</strong> {userData.interests}</p>

          <h3>Selected Roles:</h3>
          <div className="role-container">
            {selectedRoles.map((role) => (
              <span key={role} className="role-badge">
                {role}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
