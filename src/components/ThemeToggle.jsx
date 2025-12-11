// File: src/components/ThemeToggle.jsx
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme, isDark } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className={`theme-toggle ${theme}`}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        >
            <span>{isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}</span>
        </button>
    );
};

export default ThemeToggle;
