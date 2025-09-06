"use client";
import "./login.css";

import { useState } from "react";

export default function LoginPage() {
  const [name, setName] = useState("");
  const [usn, setUsn] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [userDetails, setUserDetails] = useState(null);

  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, usn, password }),
    });

    const data = await res.json();

    if (res.ok && data.message === "login successful") {
      setMessage("✅ Login successful!");
      setUserDetails(data.details); // store details in state
      setName("");
      setUsn("");
      setPassword("");
    } else {
      setMessage(data.message || "❌ Login failed!");
    }
  } catch (err) {
    setMessage("⚠️ Something went wrong");
  }
};


  return (
    <div className="main-wrapper">
    <div className="register-container">
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="User Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="USN"
          value={usn}
          onChange={(e) => setUsn(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      
      {userDetails && (
  <div className="user-details">
    <h2>User Details</h2>
    <form className="details-form">
      <label>
        Name: <input type="text" value={userDetails.name} readOnly />
      </label>
      <label>
        Email: <input type="text" value={userDetails.email} readOnly />
      </label>
      <label>
        USN: <input type="text" value={userDetails.usn} readOnly />
      </label>
      <label>
        Role: <input type="text" value={userDetails.role} readOnly />
      </label>
      <label>
        Date of Birth: <input type="text" value={userDetails.dob} readOnly />
      </label>
      <label>
        Gender: <input type="text" value={userDetails.gender} readOnly />
      </label>
      <label>
        Blood Group: <input type="text" value={userDetails.blood_group} readOnly />
      </label>
      <label>
        Location: <input type="text" value={userDetails.location} readOnly />
      </label>
      <label>
        Contact: <input type="text" value={userDetails.contact} readOnly />
      </label><br/>
      <div className="update">
    <a href="/update" className="upd-link">Click to UPDATE DETAILS</a>
  </div>
    </form>
  </div>
)}
      {message && <p>{message}</p>}
    </div>
    </div>
  );
}
