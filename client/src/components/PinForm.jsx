// Create Material UI form component
// Fields:
// title
// description
// imageUrl
// Use useState for form handling
// Submit POST request to /pins
// Clear form after successful submit
// Use TextField and Button
import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import api from "../services/api";
const PinForm = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/pins", { title, description, imageUrl });
      setTitle("");
      setDescription("");
      setImageUrl("");
    } catch (error) {
      console.error("Error creating pin:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        fullWidth
        margin="normal"
      />
      <Button type="submit" variant="contained" color="primary" sx={{ mb: 2 }}>
        Create Pin
      </Button>
    </form>
  );
};

export default PinForm;
