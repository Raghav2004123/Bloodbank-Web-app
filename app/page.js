"use client"; // Needed for hooks in Next.js app dir
import "./Register.css";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [usn, setUsn] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [bloodgroup, setBloodGroup] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("");

  const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        password,
        usn,
        role,
        dob,
        gender,
        bloodgroup,
        location,
        contact,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setMessage("✅ Registration successful! Redirecting...");

      // Reset form fields
      setName("");
      setUsn("");
      setPassword("");
      setEmail("");
      setRole("");
      setDob("");
      setGender("");
      setBloodGroup("");
      setLocation("");
      setContact("");

      // Redirect after short delay
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } else {
      setMessage(data.message || "❌ Registration failed!");
    }
  } catch (error) {
    setMessage("⚠️ Something went wrong. Please try again.");
  }
};


  return (
    <div className="page-container">
  {/* Header */}
  <header className="header">
    <h1>Blood Bank Management System</h1>
  </header>

  {/* Registration Section */}
  <main className="register-container">
    <h2>Register</h2>

    <div className="register-box">
      <form onSubmit={handleRegister} className="register-form" suppressHydrationWarning>
        <input
          type="text"
          placeholder="Full Name"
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

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)} required>
          <option value="">Select Role</option>
          <option value="DONOR">Donor</option>
          <option value="RECIPIENT">Recipient</option>
        </select>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Contact Number"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          required
        />

        <select value={gender} onChange={(e) => setGender(e.target.value)} required>
          <option value="">Select Gender</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="OTHER">Other</option>
        </select>

        <select
          value={bloodgroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          required
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
        </select>

        <button type="submit">Register</button>
      </form>

      <div className="login-section">
        <h3 className="loginn">Already Registered?</h3>
        <a href="/login" className="login-link">Click for Login</a>
      </div>

      {message && <p>{message}</p>}
    </div>
  </main>

  {/* Footer */}
  <footer className="footer">
    <p>© 2025 Blood Bank Management System. All rights reserved.</p>
  </footer>
</div>


  );
}
