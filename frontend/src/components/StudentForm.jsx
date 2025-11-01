import React, { useState } from "react";
import axios from "axios";

export default function StudentForm() {
  const [form, setForm] = useState({ name: "", rollNo: "", className: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/api/students", form);
    alert("Student added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Roll No" onChange={(e) => setForm({ ...form, rollNo: e.target.value })} />
      <input placeholder="Class" onChange={(e) => setForm({ ...form, className: e.target.value })} />
      <button type="submit">Add</button>
    </form>
  );
}
