const express = require("express");
// To connect to a database
const mongoose = require("mongoose");
// end
const fs = require("fs");
const path = require("path");
const app = express();
const Product = require("./models/product.model");
const port = 3000;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// routes
// app.use("/api/products", productRoutes);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// GET - Home/Default API
app.get("/", (req, res) => {
  res.send("Hello there!");
});

// GET - Get All Products API
app.get("/api/products", (req, res) => {
  try {
    // Read data from products.json file
    const productsPath = path.join(__dirname, "products.json");
    const productsData = fs.readFileSync(productsPath, "utf8");
    const products = JSON.parse(productsData);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT - Update Product API
app.put("/api/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    console.log("Updating product with ID:", id);
    console.log("Update data:", req.body);

    // Read data from products.json file
    const productsPath = path.join(__dirname, "products.json");
    const productsData = fs.readFileSync(productsPath, "utf8");
    const products = JSON.parse(productsData);

    // Find the product index
    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Update the product
    const updatedProduct = {
      ...products[productIndex],
      ...req.body,
      id: id, // Keep the original ID
      updatedAt: new Date().toISOString(),
    };

    products[productIndex] = updatedProduct;

    // Write back to file
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete API

app.delete("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET - Get Single Product by ID API
app.get("/api/products/:id", (req, res) => {
  try {
    // Read data from products.json file
    const productsPath = path.join(__dirname, "products.json");
    const productsData = fs.readFileSync(productsPath, "utf8");
    const products = JSON.parse(productsData);

    // Find product by id
    const product = products.find((p) => p.id === req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Create New Product API
app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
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
