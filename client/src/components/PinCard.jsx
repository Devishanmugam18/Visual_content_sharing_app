// Create Material UI card component
// Show image, title, description
// Add Save button
// Add Delete button
// Use Card, CardMedia, CardContent, Button
// import React, { useState } from "react";
// import {
//   Card,
//   CardMedia,
//   CardContent,
//   Typography,
//   Button,
// } from "@mui/material";

// const PinCard = ({ pin }) => {
//   const [saved, setSaved] = useState(pin.saved);
//   setSaved(updatedPin.saved);
//   return (
//     // Create Material UI card
//     // Display pin image using CardMedia
//     // Display title and description
//     // Use Card and CardContent
//     <Card>
//       <CardMedia
//         component="img"
//         height="200"
//         image={pin.imageUrl}
//         alt={pin.title}
//       />
//       <CardContent>
//         <Typography variant="h6">{pin.title}</Typography>
//         <Typography variant="body2" color="text.secondary">
//           {pin.description}
//         </Typography>
//       </CardContent>
//       {/* // Add Save button to PinCard // On click call PATCH /pins/:id/save //
//       Toggle saved state // Button text should switch between Save and Saved */}
//       <Button variant="contained" color="primary">
//         {pin.saved ? "Saved" : "Save"}
//       </Button>
//     </Card>
//   );
// };

// export default PinCard;
// ------------------------------------------------------

import React, { useState } from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

import axios from "axios";

const PinCard = ({ pin }) => {
  const [saved, setSaved] = useState(pin.saved);

  const handleSave = async () => {
    try {
      const response = await axios.patch(
        `http://localhost:3000/api/pins/${pin._id}/save`,
      );

      setSaved(response.data.saved);
    } catch (error) {
      console.log("Error updating save status", error);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/pins/${pin._id}`);

      window.location.reload();
    } catch (error) {
      console.log("Error deleting pin", error);
    }
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={pin.imageUrl}
        alt={pin.title}
      />

      <CardContent>
        <Typography variant="h6">{pin.title}</Typography>

        <Typography variant="body2" color="text.secondary">
          {pin.description}
        </Typography>
      </CardContent>

      {/* <Button
        variant="contained"
        color={saved ? "success" : "primary"}
        onClick={handleSave}
      >
        {saved ? "Saved" : "Save"}
      </Button>
      <Button variant="outlined" color="error" onClick={handleDelete}>
        Delete
      </Button> */}
      <CardContent
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Button
          variant="contained"
          color={saved ? "success" : "primary"}
          onClick={handleSave}
          fullWidth
        >
          {saved ? "Saved" : "Save"}
        </Button>

        <Button
          variant="outlined"
          color="error"
          onClick={handleDelete}
          fullWidth
        >
          Delete
        </Button>
      </CardContent>
    </Card>
  );
};

export default PinCard;
