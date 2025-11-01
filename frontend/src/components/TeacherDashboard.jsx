import React, { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherDashboard() {
  const [studentForm, setStudentForm] = useState({ name: "", rollNo: "", className: "" });
  const [subjectForm, setSubjectForm] = useState({ name: "", maxMarks: "" });
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [marksForm, setMarksForm] = useState({ subjectId: "", marksObtained: "" });
  const [marksList, setMarksList] = useState([]);

  // Fetch subjects on load
  useEffect(() => {
    axios.get("http://localhost:5000/api/subjects").then((res) => setSubjects(res.data));
  }, []);

  // Add student
  const addStudent = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/students", studentForm);
    alert("Student Added!");
    setStudentForm({ name: "", rollNo: "", className: "" });
  };

  // Add subject
  const addSubject = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/subjects", subjectForm);
    alert("Subject Added!");
    setSubjectForm({ name: "", maxMarks: "" });
  };

  // Search students
  const searchStudents = async (e) => {
    e.preventDefault();
    const res = await axios.get(`http://localhost:5000/api/students/search?q=${searchQuery}`);
    setSearchResults(res.data);
  };

  // Select student
  const selectStudent = async (student) => {
    setSelectedStudent(student);
    const marksRes = await axios.get("http://localhost:5000/api/marks");
    const studentMarks = marksRes.data.filter((m) => m.studentId?._id === student._id);
    setMarksList(studentMarks);
  };

  // Update student details
  const updateStudent = async () => {
    await axios.put(`http://localhost:5000/api/students/${selectedStudent._id}`, selectedStudent);
    alert("Student details updated!");
  };

  // Add marks
  const addMarks = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/marks", {
      studentId: selectedStudent._id,
      subjectId: marksForm.subjectId,
      marksObtained: marksForm.marksObtained,
    });
    alert("Marks Added!");
    setMarksForm({ subjectId: "", marksObtained: "" });
    selectStudent(selectedStudent); // refresh stats
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 py-8 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center">
            <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-full p-4 mr-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Teacher Dashboard</h1>
              <p className="text-gray-600">Manage students, subjects, and grades</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Add Student Section */}
        <section className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center mb-4">
            <div className="bg-blue-100 rounded-lg p-2 mr-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Add Student</h2>
          </div>
          
          <form onSubmit={addStudent} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
              <input
                placeholder="Enter full name"
                value={studentForm.name}
                onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
              <input
                placeholder="Enter roll number"
                value={studentForm.rollNo}
                onChange={(e) => setStudentForm({ ...studentForm, rollNo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <input
                placeholder="Enter class"
                value={studentForm.className}
                onChange={(e) => setStudentForm({ ...studentForm, className: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-md"
            >
              Add Student
            </button>
          </form>
        </section>

        {/* Add Subject Section */}
        <section className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <div className="flex items-center mb-4">
            <div className="bg-green-100 rounded-lg p-2 mr-3">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-800">Add Subject</h2>
          </div>
          
          <form onSubmit={addSubject} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
              <input
                placeholder="Enter subject name"
                value={subjectForm.name}
                onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Marks</label>
              <input
                placeholder="Enter max marks"
                type="number"
                value={subjectForm.maxMarks}
                onChange={(e) => setSubjectForm({ ...subjectForm, maxMarks: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-md mt-12"
            >
              Add Subject
            </button>
          </form>
        </section>
      </div>

      {/* Search Student Section */}
      <section className="max-w-7xl mx-auto mt-6 bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
        <div className="flex items-center mb-4">
          <div className="bg-purple-100 rounded-lg p-2 mr-3">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-800">Search Student</h2>
        </div>
        
        <form onSubmit={searchStudents} className="flex gap-2 mb-4">
          <input
            placeholder="Search by name or roll number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-md"
          >
            Search
          </button>
        </form>

        {searchResults.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {searchResults.map((s) => (
              <div
                key={s._id}
                onClick={() => selectStudent(s)}
                className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-lg p-4 cursor-pointer hover:shadow-md hover:scale-[1.02] transition-all"
              >
                <div className="flex items-center">
                  <div className="bg-purple-200 rounded-full p-2 mr-3">
                    <svg className="w-5 h-5 text-purple-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{s.name}</p>
                    <p className="text-sm text-gray-600">Roll: {s.rollNo}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Selected Student Info */}
      {selectedStudent && (
        <section className="max-w-7xl mx-auto mt-6 bg-white rounded-2xl shadow-lg p-6 border border-purple-100">
          <div className="bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl p-6 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-violet-100 text-sm font-medium mb-1">Selected Student</p>
                <h2 className="text-2xl font-bold">{selectedStudent.name}</h2>
              </div>
              <div className="text-right">
                <p className="text-violet-100 text-sm font-medium mb-1">Roll Number</p>
                <p className="text-2xl font-bold">{selectedStudent.rollNo}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Update Student Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Update Student Details
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    value={selectedStudent.name}
                    onChange={(e) => setSelectedStudent({ ...selectedStudent, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
                  <input
                    value={selectedStudent.rollNo}
                    onChange={(e) => setSelectedStudent({ ...selectedStudent, rollNo: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                  <input
                    value={selectedStudent.className}
                    onChange={(e) => setSelectedStudent({ ...selectedStudent, className: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                
                <button
                  onClick={updateStudent}
                  className="w-full bg-gradient-to-r from-violet-500 to-purple-600 text-white py-2 rounded-lg font-semibold hover:from-violet-600 hover:to-purple-700 transition-all shadow-md"
                >
                  Update Details
                </button>
              </div>
            </div>

            {/* Add Marks Form */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add New Marks
              </h3>
              
              <form onSubmit={addMarks} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select
                    onChange={(e) => setMarksForm({ ...marksForm, subjectId: e.target.value })}
                    value={marksForm.subjectId}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                    required
                  >
                    <option value="">Select Subject</option>
                    {subjects.map((s) => (
                      <option key={s._id} value={s._id}>{s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Marks Obtained</label>
                  <input
                    placeholder="Enter marks"
                    type="number"
                    value={marksForm.marksObtained}
                    onChange={(e) => setMarksForm({ ...marksForm, marksObtained: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
                >
                  Add Marks
                </button>
              </form>
            </div>
          </div>

          {/* Marks Table */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <svg className="w-5 h-5 mr-2 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Current Marks
            </h3>
            
            {marksList.length > 0 ? (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-violet-50 to-purple-50">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Subject</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">Marks Obtained</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {marksList.map((m, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-800 font-medium">{m.subjectId?.name}</td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center justify-center w-16 h-10 bg-violet-100 text-violet-700 font-bold rounded-lg">
                            {m.marksObtained}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-xl border border-gray-200">
                <svg className="w-12 h-12 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-gray-500">No marks recorded yet</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}