require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connection = require("./config/database");
const configViewEngine = require("./config/viewEngine");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine
configViewEngine(app);

// API Routes
app.use("/v1/api", apiRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Backend API is running!" });
});

// Connect to DB and start server
(async () => {
  try {
    await connection();
    app.listen(PORT, () => {
      console.log(`>>> Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error(">>> Failed to start server:", error);
  }
})();
