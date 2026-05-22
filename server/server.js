// Create a minimal Express server with:
// - express
// - cors
// - dotenv
// - JSON middleware
// - health route "/"
// - PORT from env
// - app.listen

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const pinRoutes = require("./routes/pinRoutes");
dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

app.use("/api/pins", pinRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
