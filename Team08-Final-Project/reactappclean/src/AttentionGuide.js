import React, { useState } from 'react';
import { useTheme } from './ThemeContext';

const AttentionGuide = () => {
  const { theme } = useTheme();
  const [courseName, setCourseName] = useState('');
  const [credits, setCredits] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [courses, setCourses] = useState([
    { id: 1, name: 'ICSI 210', credits: 4 },
    { id: 2, name: 'ICSI 409', credits: 3 },
    { id: 3, name: 'ART 110', credits: 2 },
  ]);

  const getImpact = (credits) => {
    const c = parseFloat(credits);
    if (isNaN(c)) return { label: 'UNKNOWN', color: 'secondary' };
    if (c >= 4) return { label: 'HIGH IMPACT', color: 'danger' };
    if (c === 3) return { label: 'MEDIUM IMPACT', color: 'warning' };
    return { label: 'LOW IMPACT', color: 'success' };
  };

  const handleAddCourse = () => {
    if (!courseName || !credits) {
      alert('Please enter both course name and credits.');
      return;
    }

    if (editingId) {
      setCourses(courses.map(c => 
        c.id === editingId 
          ? { ...c, name: courseName, credits: parseFloat(credits) } 
          : c
      ));
      setEditingId(null);
    } else {
      const newCourse = {
        id: Date.now(),
        name: courseName,
        credits: parseFloat(credits)
      };
      setCourses([...courses, newCourse]);
    }
    setCourseName('');
    setCredits('');
  };

  const handleEdit = (course) => {
    setEditingId(course.id);
    setCourseName(course.name);
    setCredits(course.credits);
  };

  const handleClear = () => {
    setEditingId(null);
    setCourseName('');
    setCredits('');
  };

  const removeCourse = (id) => {
    if (editingId === id) {
      handleClear();
    }
    setCourses(courses.filter(c => c.id !== id));
  };

  return (
    <div className="container mt-4">
      <div className={`card shadow-sm mb-4 ${theme === 'dark' ? 'bg-secondary text-light' : 'bg-light'}`}>
        <div className="card-body text-center">
          <h2 className="card-title">Early-Semester Attention Guide</h2>
          <p className="card-text">
            Enter your planned classes and credit hours. We'll highlight which courses matter most for GPA.
          </p>
        </div>
      </div>

      <div className="row">
        <div className="col-md-5 mb-4">
          <div className={`card h-100 ${theme === 'dark' ? 'bg-dark border-secondary text-light' : ''}`}>
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">{editingId ? 'Edit Course' : 'Add Planned Course'}</h5>
              {(courseName || credits || editingId) && (
                <button className="btn btn-sm btn-outline-secondary" onClick={handleClear}>
                  Clear
                </button>
              )}
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Course Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. BIO 101"
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Credits</label>
                <input
                  type="number"
                  className="form-control"
                  value={credits}
                  onChange={(e) => setCredits(e.target.value)}
                  placeholder="e.g. 3"
                />
              </div>
              <div className="d-grid gap-2">
                <button className={`btn ${editingId ? 'btn-warning' : 'btn-primary'}`} onClick={handleAddCourse}>
                  {editingId ? 'Update Course' : 'Add Course'}
                </button>
                {editingId && (
                  <button className="btn btn-outline-secondary" onClick={handleClear}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-7">
          <div className={`card ${theme === 'dark' ? 'bg-dark border-secondary text-light' : ''}`}>
            <div className="card-header">
              <h5 className="mb-0">Planned Semester Courses</h5>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className={`table mb-0 ${theme === 'dark' ? 'table-dark' : ''}`}>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Credits</th>
                      <th>Impact</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => {
                      const impact = getImpact(course.credits);
                      return (
                        <tr key={course.id} className="align-middle">
                          <td>{course.name}</td>
                          <td>{course.credits}</td>
                          <td>
                            <span className={`badge bg-${impact.color} text-dark`}>
                              {impact.label}
                            </span>
                          </td>
                          <td className="text-end">
                            <button 
                              className="btn btn-sm btn-outline-primary me-2"
                              onClick={() => handleEdit(course)}
                            >
                              Edit
                            </button>
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => removeCourse(course.id)}
                            >
                              ×
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {courses.length === 0 && (
                      <tr>
                        <td colSpan="4" className={`text-center py-4 ${theme === 'dark' ? 'text-white-50' : 'text-muted'}`}>
                          No courses added yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className={`card-footer small ${theme === 'dark' ? 'text-white-50' : 'text-muted'}`}>
              Impact is based on credit hours only. Higher-credit classes have higher impact on your GPA.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttentionGuide;
