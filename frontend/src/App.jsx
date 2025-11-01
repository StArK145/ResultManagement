import React from "react";
import TeacherDashboard from "./components/TeacherDashboard";
import StudentPortal from "./pages/StudentPortal";
import { Route, Routes } from "react-router-dom";
export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/" element={<StudentPortal />} />
      </Routes>
    </div>
  );
}
