import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme'; // Import your new theme
import './index.css'; // Keep your existing CSS

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      {/* CssBaseline applies the background color and normalizes styles */}
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
