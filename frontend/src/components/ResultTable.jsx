import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ResultTable() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("/api/marks").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Results</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          {data.map((m, i) => (
            <tr key={i}>
              <td>{m.studentId?.name}</td>
              <td>{m.subjectId?.name}</td>
              <td>{m.marksObtained}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
