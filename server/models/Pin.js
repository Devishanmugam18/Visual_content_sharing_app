// Create mongoose schema for Pin:
// title - required string
// description - string
// imageUrl - required string
// saved - boolean default false
// timestamps true
const mongoose = require("mongoose");

const pinSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String, required: true },
    saved: { type: Boolean, default: false },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Pin", pinSchema);
