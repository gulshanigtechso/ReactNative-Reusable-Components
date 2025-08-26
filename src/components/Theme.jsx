import React, { createContext, useContext } from 'react';

const DEFAULT_THEME = {
    colors: {
        primary: '#2563EB',
        primaryText: '#ffffff',
        background: '#ffffff',
        surface: '#F8FAFF',
        border: '#E6E9EE',
        muted: '#6B7280',
        success: '#10B981',
        danger: '#EF4444',
    },
    spacing: (n) => n * 8,
    radius: 10,
};

const ThemeContext = createContext(DEFAULT_THEME);
export const ThemeProvider = ({ theme = {}, children }) => {
    const merged = { ...DEFAULT_THEME, ...theme, colors: { ...DEFAULT_THEME.colors, ...(theme.colors || {}) } };
    return <ThemeContext.Provider value={merged}>{children}</ThemeContext.Provider>;
};
export const useTheme = () => useContext(ThemeContext);
