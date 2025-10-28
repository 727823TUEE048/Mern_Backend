const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//MongoDB Atlas connection
mongoose
  .connect("mongodb+srv://Kavi_Project1:Kavinyathanya@cluster0.sgzjcwi.mongodb.net/Community_Event?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("MongoDB Connected to Atlas"))
  .catch((err) => console.error("MongoDB connection error:", err));

//Schema
const eventSchema = new mongoose.Schema({
  title: String,
  date: String,
  description: String,
  location: String,
  contact: String,
  organizer: String
});

const Event = mongoose.model("Event", eventSchema);

//Routes
app.get("/events", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
});

app.post("/events", async (req, res) => {
  try {
    const newEvent = new Event(req.body);
    await newEvent.save();
    res.status(201).json(newEvent);
  } catch (error) {
    res.status(400).json({ message: "Error adding event", error });
  }
});

//Server
const PORT = 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));