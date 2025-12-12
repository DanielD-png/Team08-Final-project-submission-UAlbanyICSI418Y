import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import { useAuth } from './AuthContext';

const gradeToPoints = (g) => {
  const map = {
    'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };
  return map[g] ?? null;
};

const Home = () => {
  const { theme } = useTheme();
  const { userId } = useAuth();
  const [courses, setCourses] = useState([
    { id: 1, name: '', credits: '', grade: '' },
    { id: 2, name: '', credits: '', grade: '' },
    { id: 3, name: '', credits: '', grade: '' },
  ]);

  const handleChange = (id, field, value) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const addRow = () => {
    setCourses((prev) => [
      ...prev,
      { id: Date.now(), name: '', credits: '', grade: '' },
    ]);
  };

  const removeRow = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const gpa = useMemo(() => {
    let pts = 0;
    let creds = 0;
    for (const c of courses) {
      const p = gradeToPoints(c.grade);
      const cr = parseFloat(c.credits);
      if (p !== null && !isNaN(cr) && cr > 0) {
        pts += p * cr;
        creds += cr;
      }
    }
    return creds === 0 ? null : (pts / creds).toFixed(2);
  }, [courses]);

  return (
    <div className="text-center">
      <h1 className="display-4 mb-4">Welcome to GPA Calculator</h1>
      <p className="lead mb-5">
        Calculate your GPA instantly. Sign up to save your classes and track your progress over time.
      </p>

      <div className={`card mx-auto p-4 shadow-sm ${theme === 'dark' ? 'bg-secondary text-light' : 'bg-white'}`} style={{ maxWidth: '800px' }}>
        <h3 className="mb-4">Quick Calculator</h3>
        
        <div className="table-responsive">
          <table className={`table ${theme === 'dark' ? 'table-dark table-hover' : 'table-hover'}`}>
            <thead>
              <tr>
                <th>Course Name</th>
                <th>Credits</th>
                <th>Grade</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. Math 101"
                      value={c.name}
                      onChange={(e) => handleChange(c.id, 'name', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Credits"
                      value={c.credits}
                      onChange={(e) => handleChange(c.id, 'credits', e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      className="form-select"
                      value={c.grade}
                      onChange={(e) => handleChange(c.id, 'grade', e.target.value)}
                    >
                      <option value="">Select Grade</option>
                      <option value="A">A</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B">B</option>
                      <option value="B-">B-</option>
                      <option value="C+">C+</option>
                      <option value="C">C</option>
                      <option value="C-">C-</option>
                      <option value="D+">D+</option>
                      <option value="D">D</option>
                      <option value="D-">D-</option>
                      <option value="F">F</option>
                    </select>
                  </td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => removeRow(c.id)}>
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-3">
          <button className="btn btn-success" onClick={addRow}>
            + Add Course
          </button>
          <div className="h4 m-0">
            GPA: <span className="badge bg-primary">{gpa ?? '---'}</span>
          </div>
        </div>
      </div>

      {!userId && (
        <div className="mt-5">
          <h3>Want to save your progress?</h3>
          <div className="mt-3">
            <Link to="/Signup" className="btn btn-lg btn-primary me-3">Create Account</Link>
            <Link to="/Login" className={`btn btn-lg ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'}`}>Login</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
