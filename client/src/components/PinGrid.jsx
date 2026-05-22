// Create responsive Material UI grid layout
// Receive pins prop
// Map pins and render PinCard
// Mobile 1 column
// Tablet 3 columns
// Desktop 4 columns
import React from "react";
import { Grid, Typography } from "@mui/material";
import PinCard from "./PinCard";

const PinGrid = ({ pins }) => {
  if (pins.length === 0) {
    return <Typography variant="h6">No Pins Available</Typography>;
  }
  return (
    // Create responsive Material UI grid layout
    // Accept pins prop
    // Map through pins
    // Render PinCard for each pin
    <Grid container spacing={3}>
      {pins?.map((pin) => (
        <Grid xs={12} sm={6} md={4} lg={3} key={pin._id}>
          <PinCard key={pin._id} pin={pin} />
        </Grid>
      ))}
    </Grid>
  );
};

export default PinGrid;
