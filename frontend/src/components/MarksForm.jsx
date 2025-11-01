import React, { useState, useEffect } from "react";
import axios from "axios";

export default function MarksForm() {
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [marks, setMarks] = useState({ studentId: "", subjectId: "", marksObtained: "" });

  useEffect(() => {
    axios.get("/api/students").then(res => setStudents(res.data));
    axios.get("/api/subjects").then(res => setSubjects(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("/api/marks", marks);
    alert("Marks added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Marks</h2>
      <select onChange={(e) => setMarks({ ...marks, studentId: e.target.value })}>
        <option>Select Student</option>
        {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>

      <select onChange={(e) => setMarks({ ...marks, subjectId: e.target.value })}>
        <option>Select Subject</option>
        {subjects.map(sub => <option key={sub._id} value={sub._id}>{sub.name}</option>)}
      </select>

      <input placeholder="Marks Obtained" onChange={(e) => setMarks({ ...marks, marksObtained: e.target.value })} />
      <button type="submit">Add Marks</button>
    </form>
  );
}
