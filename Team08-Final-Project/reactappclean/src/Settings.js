import React from 'react';
import { useTheme } from './ThemeContext';

const Settings = () => {
  const { 
    theme, setTheme, 
    fontSize, setTextSize, 
    buttonSize, setButtonSize 
  } = useTheme();

  // Determine current text size label for UI state
  let currentTextSize = 'normal';
  if (fontSize < 0.9) currentTextSize = 'small';
  else if (fontSize > 1.1) currentTextSize = 'large';

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Settings</h2>

      <div className={`card p-4 ${theme === 'dark' ? 'bg-secondary text-light' : 'bg-light'}`}>
        <h4 className="mb-4">Appearance</h4>

        {/* Theme Toggle */}
        <div className="mb-4">
          <label className="form-label d-block fw-bold">Theme</label>
          <div className="form-check form-switch">
            <input 
              className="form-check-input" 
              type="checkbox" 
              id="themeSwitch"
              checked={theme === 'light'}
              onChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            />
            <label className="form-check-label" htmlFor="themeSwitch">
              {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
            </label>
          </div>
        </div>

        {/* Text Size Control */}
        <div className="mb-4">
          <label className="form-label d-block fw-bold">Text Size</label>
          <div className="btn-group w-100" role="group">
            <button 
              type="button" 
              className={`btn ${currentTextSize === 'small' ? 'btn-primary' : (theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setTextSize('small')}
            >
              Small
            </button>
            <button 
              type="button" 
              className={`btn ${currentTextSize === 'normal' ? 'btn-primary' : (theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setTextSize('normal')}
            >
              Normal
            </button>
            <button 
              type="button" 
              className={`btn ${currentTextSize === 'large' ? 'btn-primary' : (theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setTextSize('large')}
            >
              Large
            </button>
          </div>
        </div>

        {/* Button Size Control */}
        <div className="mb-4">
          <label className="form-label d-block fw-bold">Button Size</label>
          <div className="btn-group w-100" role="group">
            <button 
              type="button" 
              className={`btn ${buttonSize === 'normal' ? 'btn-primary' : (theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setButtonSize('normal')}
            >
              Normal
            </button>
            <button 
              type="button" 
              className={`btn ${buttonSize === 'large' ? 'btn-primary' : (theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark')}`}
              onClick={() => setButtonSize('large')}
            >
              Large
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
