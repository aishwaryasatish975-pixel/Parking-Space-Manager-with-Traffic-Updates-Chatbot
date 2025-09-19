import { createTheme } from '@mui/material/styles';

// Define your custom color palette
const theme = createTheme({
  palette: {
    primary: {
      main: '#016D77', // Slate Gray
    },
    secondary: {
      main: '#E5B700', // Dark Gray
    },
    background: {
      default: '#F5F5F5', // Warm Cream
      paper: '#ffffff',
    },
    success: {
      main: '#4CAF50', // Green
    },
    warning: {
      main: '#FFC107', // Amber
    },
    error: {
      main: '#DC3545', // Red
    },
  },
  // --- Font & Typography Settings ---
    typography: {
    // ✅ Use 'Lora' for headings
        fontFamily: ['Outfit', 'sans-serif'].join(','),
        h1: {
        fontFamily: ['Lora', 'serif'].join(','),
        fontWeight: 700,
        },
        h2: {
        fontFamily: ['Lora', 'serif'].join(','),
      fontWeight: 700,
    },
    h3: {
      fontFamily: ['Lora', 'serif'].join(','),
      fontWeight: 700,
    },
    h4: {
      fontFamily: ['Lora', 'serif'].join(','),
      fontWeight: 600,
    },
    h5: {
      fontFamily: ['Lora', 'serif'].join(','),
      fontWeight: 600,
    },
    h6: {
      fontFamily: ['Lora', 'serif'].join(','),
      fontWeight: 600,
    },
    // ✅ Use 'Outfit' for body text by default
    body1: {
      fontFamily: ['Outfit', 'sans-serif'].join(','),
    },
    body2: {
      fontFamily: ['Outfit', 'sans-serif'].join(','),
    },
    button: {
      fontFamily: ['Outfit', 'sans-serif'].join(','),
      fontWeight: 600,
      textTransform: 'none', // Optional: for a cleaner button look
    },
  },
  components: {
    // Style overrides for a softer, more elegant look
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none', // Use standard capitalization for buttons
          fontWeight: 500,
        }
      }
    },
    MuiChip: {
       styleOverrides: {
        root: {
          color: '#ffffff', // Make chip text white for better contrast
        }
      }
    }
  }
});

export default theme;
