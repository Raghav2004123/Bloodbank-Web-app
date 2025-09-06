"use client"; // Needed for hooks in Next.js app dir
import "./Register.css";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [usn, setUsn] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [dob, setDob] = useState("");
  const [blood_group, setBloodGroup] = useState("");
  const [location, setLocation] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("");

  const handleUpdate = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/profile_update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        usn,
        role,
        dob,
        gender,
        blood_group,
        location,
        contact,
      }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      setMessage("✅ Update successful!");

      // Reset form fields
      setUsn("");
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
      setMessage(data.message || "❌ Update failed!");
    }
  } catch (error) {
    setMessage("⚠️ Something went wrong. Please try again.");
  }
};


  return (
    <div className="register-container">
  <h1>UPDATE DETAILS</h1>

  <form onSubmit={handleUpdate} className="register-form">
    <h2 className="textt">Enter your USN</h2>
    <input
      type="text"
      placeholder="USN"
      value={usn}
      onChange={(e) => setUsn(e.target.value)}
      required
    />
    <h2 className="textt">Enter Details to UPDATE</h2>

    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />

    {/* Dropdown for Role */}
    <select value={role} onChange={(e) => setRole(e.target.value)} required>
      <option value="">Select Role</option>
      <option value="DONOR">Donor</option>
      <option value="RECIPIENT">Recipient</option>
    </select>

    {/* Date picker */}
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

    {/* Dropdown for Gender */}
    <select value={gender} onChange={(e) => setGender(e.target.value)} required>
      <option value="">Select Gender</option>
      <option value="MALE">Male</option>
      <option value="FEMALE">Female</option>
      <option value="OTHER">Other</option>
    </select>

    {/* Dropdown for Blood Group */}
    <select
      value={blood_group}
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

    <button type="submit">UPDATE</button>
  </form>

  {message && <p>{message}</p>}
</div>

  );
}
