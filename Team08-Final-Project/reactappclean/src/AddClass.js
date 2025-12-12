import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';

const AddClass = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [courseName, setCourseName] = useState('');
  const [credits, setCredits] = useState('');
  const [letterGrade, setLetterGrade] = useState('');
  const [year, setYear] = useState('');
  const [semester, setSemester] = useState('Spring');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const uid = localStorage.getItem('userId');
    if (!uid) {
      navigate('/Login');
      return;
    }

    if (location.state && location.state.classData) {
      const c = location.state.classData;
      setEditingId(c._id);
      setCourseName(c.courseName);
      setCredits(c.credits);
      setLetterGrade(c.letterGrade);
      setYear(c.year);
      setSemester(c.semester);
    }
  }, [navigate, location.state]);

  const handleSave = (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');

    const creditsNum = Number(credits);
    const yearNum = Number(year);

    if (!userId || !courseName || !letterGrade || !semester || !Number.isFinite(creditsNum) || creditsNum <= 0 || !Number.isInteger(yearNum) || yearNum <= 0) {
      alert('Please fill all fields: course, positive credits, letter grade, valid year, semester.');
      return;
    }

    const payload = {
      userId,
      courseName,
      credits: creditsNum,
      letterGrade,
      year: yearNum,
      semester
    };

    if (editingId) {
      axios
        .put(`http://localhost:9000/classes/${editingId}`, payload)
        .then(() => {
          alert('Class updated');
          navigate('/Classes');
        })
        .catch((err) => {
          const msg = err?.response?.data || 'Error updating class';
          alert(msg);
        });
    } else {
      axios
        .post('http://localhost:9000/classes', payload)
        .then(() => {
          setCourseName('');
          setCredits('');
          setLetterGrade('');
          setYear('');
          setSemester('Spring');
          alert('Class saved');
        })
        .catch((err) => {
          const msg = err?.response?.data || 'Error saving class';
          alert(msg);
        });
    }
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>{editingId ? 'Edit Class' : 'Add Class'}</h3>
        <button className="btn btn-secondary" onClick={() => navigate('/Classes')}>
          &larr; Back to Classes
        </button>
      </div>

      <div className="mb-3">
        <label className="form-label">Course Name</label>
        <input className="form-control" value={courseName} onChange={(e) => setCourseName(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Credits</label>
        <input type="number" className="form-control" value={credits} onChange={(e) => setCredits(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Letter Grade</label>
        <select className="form-select" value={letterGrade} onChange={(e) => setLetterGrade(e.target.value)}>
          <option value="">Select Grade</option>
          <option>A</option>
          <option>A-</option>
          <option>B+</option>
          <option>B</option>
          <option>B-</option>
          <option>C+</option>
          <option>C</option>
          <option>C-</option>
          <option>D+</option>
          <option>D</option>
          <option>D-</option>
          <option>F</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Year</label>
        <input type="number" className="form-control" value={year} onChange={(e) => setYear(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Semester</label>
        <select className="form-select" value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option>Spring</option>
          <option>Summer</option>
          <option>Fall</option>
          <option>Winter</option>
        </select>
      </div>

      <button className="btn btn-primary" onClick={handleSave}>{editingId ? 'Update Class' : 'Save Class'}</button>
    </div>
  );
};

export default AddClass;
