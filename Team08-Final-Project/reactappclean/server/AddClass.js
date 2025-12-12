import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddClass = () => {
  const navigate = useNavigate();
  const [courseName, setCourseName] = useState('');
  const [credits, setCredits] = useState('');
  const [letterGrade, setLetterGrade] = useState('');
  const [year, setYear] = useState('');
  const [semester, setSemester] = useState('Spring');

  useEffect(() => {
    const uid = localStorage.getItem('userId');
    if (!uid) navigate('/Login');
  }, [navigate]);

  const handleCreate = (e) => {
    e.preventDefault();
    const userId = localStorage.getItem('userId');

    const creditsNum = Number(credits);
    const yearNum = Number(year);

    if (!userId || !courseName || !letterGrade || !semester || !Number.isFinite(creditsNum) || creditsNum <= 0 || !Number.isInteger(yearNum) || yearNum <= 0) {
      alert('Please fill all fields: course, positive credits, letter grade, valid year, semester.');
      return;
    }

    axios
      .post('http://localhost:9000/classes', {
        userId,
        courseName,
        credits: creditsNum,
        letterGrade,
        year: yearNum,
        semester
      })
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
  };

  return (
    <div className="container mt-4">
      <h3>Add Class</h3>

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

      <button className="btn btn-primary" onClick={handleCreate}>Save Class</button>
    </div>
  );
};

export default AddClass;
