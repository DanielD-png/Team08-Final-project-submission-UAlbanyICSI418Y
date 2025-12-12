import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (event) => {
    event.preventDefault();
    axios
      .post('http://localhost:9000/login', {
        email: email.trim().toLowerCase(),
        password
      })
      .then((res) => {
        if (res.data && res.data.message === 'Login successful') {
          login(res.data.userId);
          navigate('/Classes');
        } else {
          alert('Login Failed');
        }
      })
      .catch(() => alert('Error in Login'));
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleLogin}
      >
        Submit
      </button>

      <p className="mt-3">
        <Link to="/Signup">Signup</Link>
      </p>
    </div>
  );
};

export default Login;
