import React, { useState } from "react";

function UserForm({ onSubmit }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [interests, setInterests] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ firstName, lastName, age, interests });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>👤 Create Your Profile</h2>

      <label>First Name:</label>
      <input
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        required
      />

      <label>Last Name:</label>
      <input
        type="text"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        required
      />

      <label>Age:</label>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <label>Interests:</label>
      <input
        type="text"
        value={interests}
        onChange={(e) => setInterests(e.target.value)}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default UserForm;
