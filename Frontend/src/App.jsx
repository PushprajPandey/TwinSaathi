import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import FrontPage from './components/FrontPage';

function App() {
  return (
    <ThemeProvider>
      <FrontPage />
    </ThemeProvider>
  );
};

export default App;
