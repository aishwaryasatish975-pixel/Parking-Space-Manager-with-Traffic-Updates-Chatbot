import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid, Card, CardContent, Typography, Button, Chip, Stack,
  CircularProgress, Box, Modal, TextField, Paper
} from "@mui/material";
import { alpha } from '@mui/material/styles';
import LocalParkingIcon from "@mui/icons-material/LocalParking";
import ReceiptIcon from '@mui/icons-material/Receipt';

// Style for the modal pop-ups
const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '1px solid #000',
  borderRadius: 3,
  boxShadow: 24,
  p: 4,
};

export default function ParkingDashboard() {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(null);

  // State for the booking modal
  const [openBookingModal, setOpenBookingModal] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState(null);
  const [userName, setUserName] = useState("");

  // State for the billing modal
  const [openBillModal, setOpenBillModal] = useState(false);
  const [billDetails, setBillDetails] = useState(null);

  const backendBase = "http://localhost:5000/api";

  const fetchSpots = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${backendBase}/parking`);
      setSpots(res.data || []);
    } catch (err) {
      console.error("Failed to fetch spots:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpots();
  }, []);

  // --- Modal Handlers ---
  const handleOpenBookingModal = (spot) => {
    setSelectedSpot(spot);
    setOpenBookingModal(true);
  };

  const handleCloseBookingModal = () => {
    setOpenBookingModal(false);
    setSelectedSpot(null);
    setUserName("");
  };

  const handleCloseBillModal = () => {
    setOpenBillModal(false);
    setBillDetails(null);
  };

  // --- API Call Handlers ---
  const handleBookSpot = async () => {
    if (!userName.trim()) {
      alert("Please enter your name.");
      return;
    }
    setActionLoading(selectedSpot._id);
    try {
      await axios.post(`${backendBase}/parking/book/${selectedSpot._id}`, { userName });
      await fetchSpots();
    } catch (err) {
      console.error(err);
      alert(`Error: ${err.response?.data?.message || 'Could not book spot'}`);
    } finally {
      setActionLoading(null);
      handleCloseBookingModal();
    }
  };

  const handleFreeSpot = async (id) => {
    setActionLoading(id);
    try {
      const res = await axios.post(`${backendBase}/parking/free/${id}`);
      setBillDetails(res.data.bill);
      setOpenBillModal(true);
      await fetchSpots();
    } catch (err) {
      console.error(err);
      alert(`Error: ${err.response?.data?.message || 'Could not free spot'}`);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>;
  }

  return (
    <div>
      {/* --- Main Dashboard UI --- */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h5">Parking Spots</Typography>
        <Button variant="outlined" startIcon={<LocalParkingIcon />} onClick={fetchSpots}>Refresh</Button>
      </Stack>
      
      {/* ✅ Replaced the scrolling Stack with a responsive Grid */}
      <Grid container spacing={3}>
        {spots.length === 0 && (
          <Grid item xs={12}>
            <Typography color="textSecondary">No parking spots available.</Typography>
          </Grid>
        )}
        {spots.map((spot) => (
          // ✅ Responsive breakpoints: 1 card on tiny screens, 2 on small, 3 on medium, etc.
          <Grid item key={spot._id} xs={12} sm={6} md={4} lg={2.4}>
            <Card 
              elevation={4} 
              sx={(theme) => ({
                height: '100%', // Makes cards in the same row have the same height
                display: 'flex',
                flexDirection: 'column',
                bgcolor: spot.isBooked 
                  ? alpha(theme.palette.error.main, 0.08) 
                  : alpha(theme.palette.success.main, 0.08)
              })}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6">Spot {spot.spotNumber}</Typography>
                  <Chip
                    label={spot.isBooked ? "Booked" : "Free"}
                    size="small"
                    color={spot.isBooked ? "error" : "success"}
                  />
                </Stack>

                {spot.isBooked ? (
                  <>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      By: <strong>{spot.bookedBy}</strong>
                    </Typography>
                    <Typography variant="caption" display="block" color="text.secondary">
                      At: {new Date(spot.bookedAt).toLocaleTimeString()}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="body2" color="text.secondary">Available now</Typography>
                )}
                
                {/* ✅ Pushes the buttons to the bottom of the card */}
                <Box sx={{ flexGrow: 1 }} /> 
                
                <Stack spacing={1} mt={2}>
                  {spot.isBooked ? (
                    <Button
                      fullWidth variant="contained" color="warning"
                      onClick={() => handleFreeSpot(spot._id)}
                      disabled={actionLoading === spot._id}
                    >
                      {actionLoading === spot._id ? "..." : "Free & Bill"}
                    </Button>
                  ) : (
                    <Button
                      fullWidth variant="contained" color="primary"
                      onClick={() => handleOpenBookingModal(spot)}
                      disabled={actionLoading === spot._id}
                    >
                      Book
                    </Button>
                  )}
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* --- Modals (No changes needed here) --- */}
      <Modal open={openBookingModal} onClose={handleCloseBookingModal}>
        <Box sx={modalStyle}>
          <Typography variant="h6">Book Spot {selectedSpot?.spotNumber}</Typography>
          <TextField
            fullWidth margin="normal" label="Your Name"
            variant="outlined" value={userName}
            onChange={(e) => setUserName(e.target.value)}
            autoFocus
          />
          <Stack direction="row" spacing={2} mt={2}>
            <Button variant="contained" onClick={handleBookSpot}>Confirm Booking</Button>
            <Button variant="outlined" onClick={handleCloseBookingModal}>Cancel</Button>
          </Stack>
        </Box>
      </Modal>

      <Modal open={openBillModal} onClose={handleCloseBillModal}>
        <Paper sx={modalStyle}>
          <Stack direction="row" alignItems="center" gap={1} mb={2}>
            <ReceiptIcon color="primary" />
            <Typography variant="h6">Parking Bill</Typography>
          </Stack>
          {billDetails && (
            <Stack spacing={1.5}>
              <Typography><strong>Spot:</strong> {billDetails.spotNumber}</Typography>
              <Typography><strong>Name:</strong> {billDetails.bookedBy}</Typography>
              <Typography><strong>Checked In:</strong> {new Date(billDetails.bookedAt).toLocaleString()}</Typography>
              <Typography><strong>Checked Out:</strong> {new Date(billDetails.freedAt).toLocaleString()}</Typography>
              <Typography><strong>Duration:</strong> {billDetails.durationHours} hours</Typography>
              <Typography variant="h5" mt={2} color="primary.main">
                <strong>Total: ₹{billDetails.totalCost}</strong>
              </Typography>
            </Stack>
          )}
          <Button variant="contained" onClick={handleCloseBillModal} sx={{ mt: 3, width: '100%' }}>Close</Button>
        </Paper>
      </Modal>
    </div>
  );
}
