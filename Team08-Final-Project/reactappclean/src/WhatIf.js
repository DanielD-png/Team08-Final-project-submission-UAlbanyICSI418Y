import React, { useState } from 'react';
import { useTheme } from './ThemeContext';

const gradeToPoints = (g) => {
  const map = {
    'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'D-': 0.7,
    'F': 0.0
  };
  return map[g] ?? 0;
};

const WhatIf = () => {
  const { theme } = useTheme();
  
  const [currentGPA, setCurrentGPA] = useState('');
  const [currentCredits, setCurrentCredits] = useState('');
  const [targetGPA, setTargetGPA] = useState('');
  
  const [plannedCourses, setPlannedCourses] = useState([
    { id: 1, name: '', credits: '', targetGrade: '' },
    { id: 2, name: '', credits: '', targetGrade: '' },
    { id: 3, name: '', credits: '', targetGrade: '' },
  ]);

  const [result, setResult] = useState(null);

  const handleCourseChange = (id, field, value) => {
    setPlannedCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const addCourse = () => {
    setPlannedCourses((prev) => [
      ...prev,
      { id: Date.now(), name: '', credits: '', targetGrade: '' },
    ]);
  };

  const removeCourse = (id) => {
    setPlannedCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const calculateScenario = () => {
    const currGPA = parseFloat(currentGPA);
    const currCreds = parseFloat(currentCredits);
    const targGPA = parseFloat(targetGPA);

    if (isNaN(currGPA) || isNaN(currCreds)) {
      alert('Please enter valid Current GPA and Credits Completed.');
      return;
    }

    let semPoints = 0;
    let semCredits = 0;
    const highImpactCourses = [];

    plannedCourses.forEach(c => {
      const creds = parseFloat(c.credits);
      const points = gradeToPoints(c.targetGrade);
      
      if (!isNaN(creds) && creds > 0) {
        semPoints += points * creds;
        semCredits += creds;
        
        // Identify high impact courses (e.g., 4+ credits)
        if (creds >= 4) {
          highImpactCourses.push(c.name || 'Unnamed Course');
        }
      }
    });

    if (semCredits === 0) {
      alert('Please add at least one course with valid credits.');
      return;
    }

    const totalPoints = (currGPA * currCreds) + semPoints;
    const totalCredits = currCreds + semCredits;
    const projectedGPA = (totalPoints / totalCredits).toFixed(2);

    let status = '';
    let statusColor = '';
    
    if (!isNaN(targGPA)) {
      if (parseFloat(projectedGPA) >= targGPA) {
        status = 'On track to meet your target!';
        statusColor = 'text-success';
      } else {
        status = `Short of target (${targGPA}).`;
        statusColor = 'text-warning';
      }
    }

    setResult({
      projectedGPA,
      semCredits,
      status,
      statusColor,
      highImpactCourses
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">What-If / Target GPA Planner</h2>
      
      <div className={`card p-4 mb-4 shadow-sm ${theme === 'dark' ? 'bg-secondary text-light' : 'bg-light'}`}>
        <p className="lead">
          Set a target GPA and try different grade scenarios to see what you need this semester.
        </p>
      </div>

      <div className="row">
        <div className="col-md-8">
          {/* Current Stats Section */}
          <div className={`card p-3 mb-4 ${theme === 'dark' ? 'bg-dark border-secondary text-light' : ''}`}>
            <h5 className="card-title border-bottom pb-2">Your Current Stats</h5>
            <div className="row g-3">
              <div className="col-md-4">
                <label className="form-label">Current Cumulative GPA</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={currentGPA}
                  onChange={(e) => setCurrentGPA(e.target.value)}
                  placeholder="3.0"
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Credits Completed</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={currentCredits}
                  onChange={(e) => setCurrentCredits(e.target.value)}
                  placeholder="60"
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Target Cumulative GPA</label>
                <input 
                  type="number" 
                  className="form-control" 
                  value={targetGPA}
                  onChange={(e) => setTargetGPA(e.target.value)}
                  placeholder="3.5"
                />
              </div>
            </div>
          </div>

          {/* Scenario Section */}
          <div className={`card p-3 mb-4 ${theme === 'dark' ? 'bg-dark border-secondary text-light' : ''}`}>
            <h5 className="card-title border-bottom pb-2">Scenario: Planned Courses & Target Grades</h5>
            <div className="table-responsive">
              <table className={`table ${theme === 'dark' ? 'table-dark' : ''}`}>
                <thead>
                  <tr>
                    <th>Course</th>
                    <th style={{width: '100px'}}>Credits</th>
                    <th style={{width: '150px'}}>Target Grade</th>
                    <th style={{width: '50px'}}></th>
                  </tr>
                </thead>
                <tbody>
                  {plannedCourses.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Course Name"
                          value={c.name}
                          onChange={(e) => handleCourseChange(c.id, 'name', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          className="form-control"
                          placeholder="Cr"
                          value={c.credits}
                          onChange={(e) => handleCourseChange(c.id, 'credits', e.target.value)}
                        />
                      </td>
                      <td>
                        <select
                          className="form-select"
                          value={c.targetGrade}
                          onChange={(e) => handleCourseChange(c.id, 'targetGrade', e.target.value)}
                        >
                          <option value="">Grade</option>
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
                        <button className="btn btn-outline-danger btn-sm" onClick={() => removeCourse(c.id)}>×</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-primary btn-sm" onClick={addCourse}>+ Add Course</button>
              <button className="btn btn-primary btn-sm" onClick={calculateScenario}>Calculate Scenario</button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="col-md-4">
          <div className={`card p-3 ${theme === 'dark' ? 'bg-dark border-secondary text-light' : ''}`}>
            <h5 className="card-title border-bottom pb-2">Projected Result</h5>
            
            {result ? (
              <div className="text-center">
                <h6 className={theme === 'dark' ? 'text-white-50' : 'text-muted'}>Projected Cumulative GPA</h6>
                <h2 className="display-4 fw-bold">{result.projectedGPA}</h2>
                {targetGPA && <p className={theme === 'dark' ? 'text-white-50' : 'text-muted'}>Target: {targetGPA}</p>}
                
                <div className={`alert ${result.statusColor === 'text-success' ? 'alert-success' : 'alert-warning'} mt-3`}>
                  <strong>Status:</strong> {result.status || 'N/A'}
                </div>

                <div className="mt-4 text-start">
                  <h6>Suggestions:</h6>
                  <ul className={`small ${theme === 'dark' ? 'text-white-50' : 'text-muted'}`}>
                    {result.highImpactCourses.length > 0 ? (
                      <li>
                        High impact courses identified: <strong>{result.highImpactCourses.join(', ')}</strong>. 
                        Focus heavily on these as they carry more weight.
                      </li>
                    ) : (
                      <li>No specific high-credit courses identified. All courses have similar impact.</li>
                    )}
                    <li>
                      You are taking <strong>{result.semCredits}</strong> credits this semester. 
                      Ensure you balance your workload.
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <p className={`text-center py-5 ${theme === 'dark' ? 'text-white-50' : 'text-muted'}`}>
                Enter your stats and planned courses, then click "Calculate Scenario" to see results.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIf;
