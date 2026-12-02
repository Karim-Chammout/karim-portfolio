import { createContext, ReactNode, useCallback, useMemo, useState } from 'react';

interface ThemeContextType {
  selectedTheme: string;
  themeToggler: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({} as ThemeContextType);

const getInitialTheme = () => {
  const savedTheme = localStorage.getItem('currentTheme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
    return 'light';
  }

  return 'dark';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [selectedTheme, setSelectedTheme] = useState(getInitialTheme);

  const themeToggler = useCallback(() => {
    if (selectedTheme === 'dark') {
      setSelectedTheme('light');
      localStorage.setItem('currentTheme', 'light');
    } else {
      setSelectedTheme('dark');
      localStorage.setItem('currentTheme', 'dark');
    }
  }, [selectedTheme]);

  const value = useMemo(
    () => ({
      selectedTheme,
      themeToggler,
    }),
    [selectedTheme, themeToggler]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
