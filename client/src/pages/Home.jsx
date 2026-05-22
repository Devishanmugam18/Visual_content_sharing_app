// Create Home component
// Fetch pins from API using useEffect
// Store pins using useState
// Render heading and PinGrid component
// Use Material UI Container and Typography

import React, { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import PinGrid from "../components/PinGrid";
import api from "../services/api";
import PinForm from "../components/PinForm";

const Home = () => {
  const [pins, setPins] = useState([]);

  useEffect(() => {
    const fetchPins = async () => {
      try {
        const response = await api.get("/pins");
        setPins(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error fetching pins:", error);
      }
    };

    fetchPins();
  }, []);
  console.log(pins);

  return (
    // Create Home component using Material UI
    // Fetch pins from http://localhost:3000/api/pins using axios
    // Store pins in state
    // Show page title "VisionBoard"
    // Render PinGrid component with pins prop
    // Use useEffect and useState
    // Use Container and Typography
    <Container sx={{ py: 4 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
        textalign="center"
      >
        Zuntra's Pinterest
      </Typography>
      <PinForm />
      <PinGrid pins={pins} />
    </Container>
  );
};

export default Home;
