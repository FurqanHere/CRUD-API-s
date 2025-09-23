const express = require("express");
const mongoose = require("mongoose");
const app = express();
const port = 3000;

// Import routes
const productRoutes = require("./routes/products.route");

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS middleware to allow frontend to communicate with backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3001');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Routes
app.use("/api/products", productRoutes);


// Home/Default API
app.get("/", (req, res) => {
  res.send("Hello there! Product CRUD API is running.");
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

mongoose
  .connect(
    "mongodb+srv://furqanatiq123_db_user:RnhsqE8Wxra8zYAl@crud.ksg65i7.mongodb.net/?retryWrites=true&w=majority&appName=CRUD"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });
