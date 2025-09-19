import React from "react";
import { Container, Box, Typography, Paper } from "@mui/material";
import ParkingDashboard from "./components/ParkingDashboard"; 
import Chatbot from "./components/Chatbot"; 

function App() {
  return (
    // The main container with the warm cream background is applied via the theme
    <Container maxWidth="xl" sx={{ py: 4 }}>
      
      {/* --- Main Header --- */}
      {/* ✅ Added justifyContent: 'center' to center the title */}
      <Box display="flex" alignItems="center"  gap={2} mb={4}>
        <Typography variant="h3" component="h1">
          🚗 Parking Space Manager
        </Typography>
      </Box>

      {/* We will wrap the two main components in a Paper element for a clean, contained look */}
      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4 }}>
        <ParkingDashboard />
        <Box mt={6}>
          <Chatbot />
        </Box>
      </Paper>

    </Container>
  );
}

export default App;

