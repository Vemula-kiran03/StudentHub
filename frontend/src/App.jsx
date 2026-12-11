import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Settings,
  GraduationCap,
  BookMarked,
  UserCheck,
  Pencil,
  Trash2,
  Search,
  Plus,
  X
} from "lucide-react";

import "./App.css";

const API_URL = "http://localhost:5000/api/students";

const courseOptions = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil"
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    year: ""
  });

  // Fetch students for refresh after Add, Edit or Delete
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch students");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial student loading
  useEffect(() => {
    const controller = new AbortController();

    const loadInitialStudents = async () => {
      try {
        const response = await fetch(API_URL, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Unable to fetch students");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setStudents(data);
        }
      } catch (err) {
        if (err.name !== "AbortError" && !controller.signal.aborted) {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadInitialStudents();

    return () => controller.abort();
  }, []);

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      course: "",
      year: ""
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Handle form input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Add or update student
  const saveStudent = async (event) => {
    event.preventDefault();

    if (formData.name.trim().length < 3) {
      alert("Student name must contain at least 3 characters");
      return;
    }

    if (!formData.course) {
      alert("Please select a course");
      return;
    }

    if (!formData.year || Number(formData.year) < 1 || Number(formData.year) > 5) {
      alert("Please enter a valid year between 1 and 5");
      return;
    }

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          year: Number(formData.year)
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      alert(
        editingId
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  // Edit student
  const editStudent = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      course: student.course,
      year: String(student.year)
    });

    setEditingId(student._id);
    setShowForm(true);
    setActivePage("Students");
  };

  // Delete student
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete student");
      }

      alert("Student deleted successfully!");
      fetchStudents();
    } catch (err) {
      alert(err.message);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText)
    );
  });

  // Dashboard statistics
  const totalStudents = students.length;

  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  const activeStudents = students.length;

  // Count students in each course
  const getCourseCount = (course) => {
    return students.filter(
      (student) => student.course === course
    ).length;
  };

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="logo">
          <GraduationCap size={30} />
          <h2>StudentHub</h2>
        </div>

        <nav className="sidebar-nav">

          <p
            className={activePage === "Dashboard" ? "active" : ""}
            onClick={() => setActivePage("Dashboard")}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </p>

          <p
            className={activePage === "Students" ? "active" : ""}
            onClick={() => setActivePage("Students")}
          >
            <Users size={20} />
            Students
          </p>

          <p
            className={activePage === "Courses" ? "active" : ""}
            onClick={() => setActivePage("Courses")}
          >
            <BookOpen size={20} />
            Courses
          </p>

          <p
            className={activePage === "Settings" ? "active" : ""}
            onClick={() => setActivePage("Settings")}
          >
            <Settings size={20} />
            Settings
          </p>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="top-header">
          <h1>{activePage}</h1>

          <div className="admin-profile">
            <span>Admin</span>
            <div className="profile-icon">A</div>
          </div>
        </header>

        {/* Dashboard Page */}
        {activePage === "Dashboard" && (
          <section className="page-content">

            <h2>Student Management System</h2>
            <p>Welcome to Student Management System</p>

            <div className="stats">

              <div className="stat-card">
                <div className="dashboard-icon">
                  <GraduationCap size={30} />
                </div>

                <h3>Total Students</h3>
                <h1>{totalStudents}</h1>
                <p>Registered students</p>
              </div>

              <div className="stat-card">
                <div className="dashboard-icon">
                  <BookMarked size={30} />
                </div>

                <h3>Total Courses</h3>
                <h1>{totalCourses}</h1>
                <p>Registered courses</p>
              </div>

              <div className="stat-card">
                <div className="dashboard-icon">
                  <UserCheck size={30} />
                </div>

                <h3>Active Students</h3>
                <h1>{activeStudents}</h1>
                <p>Currently registered</p>
              </div>

            </div>

            <div className="student-section">
              <h2>Recent Student Records</h2>

              {loading ? (
                <p>Loading students...</p>
              ) : students.length === 0 ? (
                <p>No student records available.</p>
              ) : (
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Year</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.slice(0, 5).map((student) => (
                        <tr key={student._id}>
                          <td>{student.name}</td>
                          <td>{student.email}</td>
                          <td>{student.course}</td>
                          <td>{student.year}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </section>
        )}

        {/* Students Page */}
        {activePage === "Students" && (
          <section className="page-content">

            <div className="student-section">

              <div className="section-header">
                <div>
                  <h2>Student Records</h2>
                  <p>Manage your student information</p>
                </div>

                <button
                  className="add-btn"
                  onClick={() => {
                    resetForm();
                    setShowForm(true);
                  }}
                >
                  <Plus size={18} />
                  Add Student
                </button>
              </div>

              {/* Student Form */}
              {showForm && (
                <form className="student-form" onSubmit={saveStudent}>

                  <div className="form-header">
                    <h3>
                      {editingId ? "Update Student" : "Add New Student"}
                    </h3>

                    <button
                      type="button"
                      className="close-btn"
                      onClick={resetForm}
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <label>Student Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                  <label>Course</label>
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Course</option>

                    {courseOptions.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>

                  <label>Year</label>
                  <input
                    type="number"
                    name="year"
                    placeholder="Enter year (1-5)"
                    min="1"
                    max="5"
                    value={formData.year}
                    onChange={handleChange}
                    required
                  />

                  <div className="form-buttons">
                    <button type="submit" className="add-btn">
                      {editingId ? "Update Student" : "Save Student"}
                    </button>

                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={resetForm}
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              )}

              {/* Search */}
              <div className="search-box">
                <Search size={20} />

                <input
                  type="text"
                  placeholder="Search by name, email or course..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>

              {error && <p className="error-message">{error}</p>}

              {loading ? (
                <p>Loading students...</p>
              ) : (
                <div className="table-container">

                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Year</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredStudents.length === 0 ? (
                        <tr>
                          <td colSpan="6">No students found</td>
                        </tr>
                      ) : (
                        filteredStudents.map((student, index) => (
                          <tr key={student._id}>
                            <td>{index + 1}</td>
                            <td>{student.name}</td>
                            <td>{student.email}</td>
                            <td>{student.course}</td>
                            <td>{student.year}</td>

                            <td>
                              <button
                                className="edit-btn"
                                onClick={() => editStudent(student)}
                                title="Edit"
                              >
                                <Pencil size={17} />
                              </button>

                              <button
                                className="delete-btn"
                                onClick={() => deleteStudent(student._id)}
                                title="Delete"
                              >
                                <Trash2 size={17} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>

                </div>
              )}

            </div>
          </section>
        )}

        {/* Courses Page */}
        {activePage === "Courses" && (
          <section className="page-content">

            <h2>Available Courses</h2>
            <p>View all courses and registered students</p>

            <div className="stats courses-grid">

              {courseOptions.map((course) => (
                <div className="stat-card" key={course}>
                  <div className="dashboard-icon">
                    <BookOpen size={30} />
                  </div>

                  <h3>{course}</h3>
                  <h1>{getCourseCount(course)}</h1>
                  <p>Registered students</p>
                </div>
              ))}

            </div>
          </section>
        )}

        {/* Settings Page */}
        {activePage === "Settings" && (
          <section className="page-content">

            <div className="student-section">
              <h2>Settings</h2>

              <h3>StudentHub Application</h3>

              <p>
                StudentHub is a Student Management System
                developed using the MERN stack.
              </p>

              <br />

              <h3>Technologies Used</h3>

              <ul>
                <li>MongoDB - Database</li>
                <li>Express.js - Backend Framework</li>
                <li>React.js - Frontend Library</li>
                <li>Node.js - Runtime Environment</li>
              </ul>

              <br />

              <h3>Application Information</h3>
              <p>Version: 1.0.0</p>
              <p>Role: Administrator</p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default App;