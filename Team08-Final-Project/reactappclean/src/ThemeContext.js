import React, { createContext, useState, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark'); // Default to dark as per design
  const [fontSize, setFontSize] = useState(1); // 1rem base size
  const [buttonSize, setButtonSize] = useState('normal'); // 'normal' or 'large'

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const increaseFontSize = () => {
    setFontSize((prev) => Math.min(prev + 0.1, 1.5)); // Max 1.5x
  };

  const decreaseFontSize = () => {
    setFontSize((prev) => Math.max(prev - 0.1, 0.8)); // Min 0.8x
  };

  // Helper for specific text size setting (Small, Normal, Large)
  const setTextSize = (size) => {
    if (size === 'small') setFontSize(0.85);
    else if (size === 'normal') setFontSize(1);
    else if (size === 'large') setFontSize(1.25);
  };

  useEffect(() => {
    document.body.className = `${theme} ${buttonSize === 'large' ? 'btn-large-mode' : ''}`;
    document.body.style.fontSize = `${fontSize}rem`;
    
    // Set background color based on theme for the whole body
    if (theme === 'dark') {
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = '#ffffff';
    } else {
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = '#000000';
    }
  }, [theme, fontSize, buttonSize]);

  return (
    <ThemeContext.Provider value={{ 
      theme, toggleTheme, setTheme,
      fontSize, increaseFontSize, decreaseFontSize, setTextSize,
      buttonSize, setButtonSize 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};
