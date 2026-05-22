// Create async controller functions for:
// getPins
// createPin
// toggleSavePin
// deletePin
// Use try catch and proper status codes
const Pin = require("../models/Pin");

exports.getPins = async (req, res) => {
  try {
    const pins = await Pin.find();
    res.status(200).json(pins);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pins", error });
  }
};

exports.createPin = async (req, res) => {
  try {
    const newPin = new Pin(req.body);

    const savedPin = await newPin.save();

    res.status(201).json(savedPin);
  } catch (error) {
    res.status(500).json({
      message: "Error creating pin",
      error: error.message,
    });
  }
};

exports.toggleSavePin = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id);

    if (!pin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    pin.saved = !pin.saved;

    const updatedPin = await pin.save();

    res.status(200).json(updatedPin);
  } catch (error) {
    res.status(500).json({
      message: "Error updating pin",
      error: error.message,
    });
  }
};

exports.deletePin = async (req, res) => {
  try {
    const deletedPin = await Pin.findByIdAndDelete(req.params.id);

    if (!deletedPin) {
      return res.status(404).json({
        message: "Pin not found",
      });
    }

    res.status(200).json({
      message: "Pin deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting pin",
      error: error.message,
    });
  }
};
