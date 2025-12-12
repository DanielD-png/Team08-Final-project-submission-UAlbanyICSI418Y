import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from './ThemeContext';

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

const gpaOf = (list) => {
  let pts = 0;
  let creds = 0;
  for (const c of list) {
    const p = gradeToPoints(c.letterGrade);
    if (p !== null && c.credits > 0) {
      pts += p * c.credits;
      creds += c.credits;
    }
  }
  if (creds === 0) return null;
  return (pts / creds).toFixed(2);
};

const semOrder = { 'Fall': 1, 'Winter': 2, 'Spring': 3, 'Summer': 4 };

const Classes = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [openYears, setOpenYears] = useState({});
  const [openSemesters, setOpenSemesters] = useState({});

  useEffect(() => {
    const uid = localStorage.getItem('userId');
    if (!uid) {
      navigate('/Login');
      return;
    }
    axios
      .get('http://localhost:9000/classes', { params: { userId: uid } })
      .then((res) => setClasses(res.data || []))
      .catch(() => {});
  }, [navigate]);

  const handleDelete = (id) => {
    const uid = localStorage.getItem('userId');
    axios
      .delete(`http://localhost:9000/classes/${id}`, { params: { userId: uid } })
      .then(() => {
        setClasses((prev) => prev.filter((c) => c._id !== id));
      })
      .catch(() => {});
  };

  const grouped = useMemo(() => {
    const y = {};
    for (const c of classes) {
      const year = c.year;
      const sem = c.semester || 'Spring';
      if (!y[year]) y[year] = {};
      if (!y[year][sem]) y[year][sem] = [];
      y[year][sem].push(c);
    }
    for (const yr of Object.keys(y)) {
      for (const sem of Object.keys(y[yr])) {
        y[yr][sem] = y[yr][sem].slice().sort((a, b) => a.courseName.localeCompare(b.courseName));
      }
    }
    return y;
  }, [classes]);

  const yearsSorted = useMemo(() => {
    return Object.keys(grouped).map(Number).sort((a, b) => a - b);
  }, [grouped]);

  const overallGPA = useMemo(() => gpaOf(classes), [classes]);

  const toggleYear = (yr) => {
    setOpenYears((s) => ({ ...s, [yr]: !s[yr] }));
  };

  const toggleSem = (yr, sem) => {
    const key = yr + '-' + sem;
    setOpenSemesters((s) => ({ ...s, [key]: !s[key] }));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Your Classes</h3>
        <Link to="/AddClass" className="btn btn-primary">Add New Class</Link>
      </div>

      {yearsSorted.length === 0 && (
        <div className="text-center py-5">
          <h4>No classes yet.</h4>
          <p className={theme === 'dark' ? 'text-white-50' : 'text-muted'}>Start by adding your first class to calculate your GPA.</p>
          <Link to="/AddClass" className="btn btn-lg btn-outline-primary mt-3">Add Class</Link>
        </div>
      )}

      {yearsSorted.map((yr) => {
        const sems = grouped[yr];
        const semNames = Object.keys(sems).sort((a, b) => (semOrder[a] || 99) - (semOrder[b] || 99));
        const yearList = semNames.flatMap((s) => sems[s]);
        const yearGPA = gpaOf(yearList);
        const yearOpen = openYears[yr] !== false;

        return (
          <div key={yr} className="mb-3 border rounded p-2">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="m-0">Year {yr}</h5>
              <div>
                <span className="me-3">Year GPA: {yearGPA ?? '-'}</span>
                <button className="btn btn-sm btn-secondary" onClick={() => toggleYear(yr)}>
                  {yearOpen ? 'Collapse Year' : 'Expand Year'}
                </button>
              </div>
            </div>

            {yearOpen && (
              <div className="mt-2">
                {semNames.map((sem) => {
                  const list = sems[sem];
                  const semGPA = gpaOf(list);
                  const key = yr + '-' + sem;
                  const semOpen = openSemesters[key] !== false;

                  return (
                    <div key={key} className="mb-2 border rounded p-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <strong className="m-0">{sem}</strong>
                        <div>
                          <span className="me-3">Semester GPA: {semGPA ?? '-'}</span>
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => toggleSem(yr, sem)}>
                            {semOpen ? 'Collapse Semester' : 'Expand Semester'}
                          </button>
                        </div>
                      </div>

                      {semOpen && (
                        <div className="mt-2">
                          <table className={`table ${theme === 'dark' ? 'table-dark' : ''}`}>
                            <thead>
                              <tr>
                                <th>Course</th>
                                <th>Credits</th>
                                <th>Letter Grade</th>
                                <th></th>
                              </tr>
                            </thead>
                            <tbody>
                              {list.map((c) => (
                                <tr key={c._id}>
                                  <td>{c.courseName}</td>
                                  <td>{c.credits}</td>
                                  <td>{c.letterGrade}</td>
                                  <td>
                                    <button 
                                      className="btn btn-sm btn-outline-primary me-2" 
                                      onClick={() => navigate('/AddClass', { state: { classData: c } })}
                                    >
                                      Edit
                                    </button>
                                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(c._id)}>
                                      Delete
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {yearsSorted.length > 0 && (
        <div className="mt-3">
          <h5>Overall GPA: {overallGPA ?? '-'}</h5>
        </div>
      )}
    </div>
  );
};

export default Classes;
