const mongoose = require("mongoose");

const connection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL);
    console.log(">>> MongoDB connected successfully!");
  } catch (error) {
    console.error(">>> MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connection;
