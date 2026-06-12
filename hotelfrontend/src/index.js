// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { ThemeProvider } from '@mui/material/styles';
// import CssBaseline from '@mui/material/CssBaseline';
// import { ThemeContextProvider, useThemeMode } from './context/ThemeContext';
// import { createAppTheme } from './theme/theme';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';

// function ThemedApp() {
//   const { mode } = useThemeMode();
//   const theme = createAppTheme(mode);
//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <App />
//     </ThemeProvider>
//   );
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <ThemeContextProvider>
//       <ThemedApp />
//     </ThemeContextProvider>
//   </React.StrictMode>
// );

// reportWebVitals();


import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// ❗️ Add proper file extensions
import { ThemeContextProvider, useThemeMode } from './context/ThemeContext.jsx';
import { createAppTheme } from './theme/theme.js';

import './index.css';
import App from './App.js';
import reportWebVitals from './reportWebVitals.js';

function ThemedApp() {
  const { mode } = useThemeMode();
  const theme = createAppTheme(mode);
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeContextProvider>
      <ThemedApp />
    </ThemeContextProvider>
  </React.StrictMode>
);

// optional: measure performance
reportWebVitals();