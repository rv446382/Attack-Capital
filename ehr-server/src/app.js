// Core modules
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
require("dotenv").config();

// Routes & Middlewares
const routes = require("./routes"); // index.js me sab routes combine honge
const { errorHandler } = require("./middlewares/error.middleware");

const app = express();

// Security & Logging
app.use(helmet());
app.use(cors());
app.use(morgan("dev"));

// Body parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Base API route
app.use("/api", routes);

// Health check route
app.get("/health", (req, res) => {
    res.json({ ok: true, env: process.env.NODE_ENV || "development" });
});

// Error handler (should be last middleware)
app.use(errorHandler);

module.exports = app;
