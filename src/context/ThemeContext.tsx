import { createContext, useState, useEffect } from "react";


interface ThemeContextType {
    theme: 'light' | 'dark';
    toggleTheme: () => void;
}

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Check localStorage or start with 'light'
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || 'light'
  );

    // Save theme changes to localStorage
    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);


      // Switch themes
    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };

   
    const value = { theme, toggleTheme };

    
    return ( 
        <ThemeContext.Provider value={value}>
        {children}
        </ThemeContext.Provider>
    );
}