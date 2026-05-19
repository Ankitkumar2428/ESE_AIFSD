const mongoose = require("mongoose");

/**
 * Connect to MongoDB Atlas
 * Uses MONGO_URI from environment variables
 * Includes retry logic and connection event handlers
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Retry connection after 5 seconds
    setTimeout(connectDB, 5000);
  }
};

// Connection event handlers
mongoose.connection.on("disconnected", () => {
  console.log("⚠️  MongoDB disconnected. Attempting reconnection...");
});

mongoose.connection.on("error", (err) => {
  console.error(`❌ MongoDB error: ${err.message}`);
});

module.exports = connectDB;
