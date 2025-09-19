import React, { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Paper, Typography, Stack } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";

export default function Chatbot() {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/chatbot", { query });
      setReply(res.data.reply);
    } catch (err) {
      console.error(err);
      setReply("Sorry, something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Typography variant="h5" mb={1} fontWeight={600}>
        Traffic Chatbot
      </Typography>

      <Typography variant="body2" color="textSecondary" mb={2}>
        Try: "traffic near mall", "traffic near station", or "traffic near airport"
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
        <TextField
          fullWidth
          placeholder="Ask about traffic near mall, station, airport..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={handleAsk}
          disabled={loading}
        >
          {loading ? "Asking..." : "Ask"}
        </Button>
      </Stack>

      {reply && (
        <Box mt={3} p={2} sx={{ bgcolor: "grey.50", borderRadius: 1 }}>
          <Typography variant="subtitle2" color="textSecondary">
            🤖 Bot reply:
          </Typography>
          <Typography mt={1}>{reply}</Typography>
        </Box>
      )}
    </Paper>
  );
}
