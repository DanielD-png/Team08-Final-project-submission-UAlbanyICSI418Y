import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom';

import { ThemeProvider } from './ThemeContext';
import { AuthProvider } from './AuthContext';
import Layout from './Layout';
import Home from './Home';
import Login from './Login';
import Signup from './Signup';
import AddClass from './AddClass';
import Classes from './Classes';
import WhatIf from './WhatIf';
import AttentionGuide from './AttentionGuide';
import Settings from './Settings';

const root = ReactDOM.createRoot(document.getElementById('root'));

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="Login" element={<Login />} />
      <Route path="Signup" element={<Signup />} />
      <Route path="AddClass" element={<AddClass />} />
      <Route path="Classes" element={<Classes />} />
      <Route path="WhatIf" element={<WhatIf />} />
      <Route path="AttentionGuide" element={<AttentionGuide />} />
      <Route path="Settings" element={<Settings />} />
    </Route>
  )
);

root.render(
  <React.StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  </React.StrictMode>
);
