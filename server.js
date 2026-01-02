const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Simple schema
const MessageSchema = new mongoose.Schema({
  text: String
});

const Message = mongoose.model("Message", MessageSchema);

// Root route (test backend is alive)
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// API route
app.get("/api/message", async (req, res) => {
  const msg = await Message.findOne();
  res.json(msg);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
