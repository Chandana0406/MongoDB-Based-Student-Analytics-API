const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Serve dashboard.html (static files)
app.use(express.static(path.join(__dirname, "../public")));

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/studentDB")
    .then(() => console.log("MongoDB connected successfully"))
    .catch(err => console.log("DB Error:", err));

// Routes
app.use("/api/students", studentRoutes);

// Dashboard Route
app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/dashboard.html"));
});

// Default Home Route
app.get("/", (req, res) => {
    res.send("Server is running on port 3000");
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
