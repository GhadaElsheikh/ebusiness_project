const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.use(express.json());

const apiUrl = "/api/v1";

app.use(`${apiUrl}/categories`, require("./routes/categoriesRoutes"));
app.use(`${apiUrl}/products`, require("./routes/productsRoutes"));

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

connectDB().then(() => {
  app.listen(3000, "0.0.0.0", () => {
    console.log("Server running on port 3000");
  });
});
