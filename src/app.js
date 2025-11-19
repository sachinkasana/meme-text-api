const express = require("express");
const cors = require("cors");
const memeRoutes = require("./routes/meme.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/meme", memeRoutes);

// Error Handler
app.use(errorHandler);

module.exports = app;
