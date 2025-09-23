const fs = require("fs");
const path = require("path");
const Product = require("../models/product.model");

// Helper function to get products from JSON file
const getProductsFromFile = () => {
  try {
    const productsPath = path.join(__dirname, "..", "products.json");
    const productsData = fs.readFileSync(productsPath, "utf8");
    return JSON.parse(productsData);
  } catch (error) {
    throw new Error(`Failed to read products file: ${error.message}`);
  }
};

// Helper function to save products to JSON file
const saveProductsToFile = (products) => {
  try {
    const productsPath = path.join(__dirname, "..", "products.json");
    fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
  } catch (error) {
    throw new Error(`Failed to save products file: ${error.message}`);
  }
};

// @route   GET /api/products
const getAllProducts = async (req, res) => {
  try {
    const products = getProductsFromFile();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const products = getProductsFromFile();
    
    const product = products.find((p) => p.id === id);
    
    if (!product) {
      return res.status(404).json({ 
        success: false,
        message: "Product not found" 
      });
    }
    
    res.status(200).json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// @route   POST /api/products
const createProduct = async (req, res) => {
  try {
    const { name, price, quantity, image } = req.body;
    
    // Validation
    if (!name || !price || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: "Name, price, and quantity are required"
      });
    }
    
    // Read existing products from JSON file
    const products = getProductsFromFile();
    
    // Generate new ID (simple increment from highest existing ID)
    const maxId = products.length > 0 ? Math.max(...products.map(p => parseInt(p.id))) : 0;
    const newId = (maxId + 1).toString();
    
    // Create new product object
    const newProduct = {
      id: newId,
      name: name.trim(),
      price: parseFloat(price),
      quantity: parseInt(quantity),
      image: image ? image.trim() : undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    // Add new product to array
    products.push(newProduct);
    
    // Save back to JSON file
    saveProductsToFile(products);
    
    res.status(201).json({
      success: true,
      data: newProduct
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// PUT /api/products/:id
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    console.log("Updating product with ID:", id);
    console.log("Update data:", updateData);
    
    // Read products from JSON file
    const products = getProductsFromFile();
    
    // Find the product index
    const productIndex = products.findIndex((p) => p.id === id);
    
    if (productIndex === -1) {
      return res.status(404).json({ 
        success: false,
        message: "Product not found" 
      });
    }
    
    // Update the product
    const updatedProduct = {
      ...products[productIndex],
      ...updateData,
      id: id, // Keep the original ID
      updatedAt: new Date().toISOString(),
    };
    
    products[productIndex] = updatedProduct;
    
    // Save back to file
    saveProductsToFile(products);
    
    res.status(200).json({
      success: true,
      data: updatedProduct
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Try to delete from MongoDB first
    try {
      const product = await Product.findByIdAndDelete(id);
      if (product) {
        return res.status(200).json({ 
          success: true,
          message: "Product deleted successfully from database" 
        });
      }
    } catch (dbError) {
      console.log("MongoDB delete failed, trying JSON file:", dbError.message);
    }
    
    // Fallback to JSON file deletion
    const products = getProductsFromFile();
    const productIndex = products.findIndex((p) => p.id === id);
    
    if (productIndex === -1) {
      return res.status(404).json({ 
        success: false,
        message: "Product not found" 
      });
    }
    
    // Remove product from array
    products.splice(productIndex, 1);
    
    // Save back to file
    saveProductsToFile(products);
    
    res.status(200).json({ 
      success: true,
      message: "Product deleted successfully" 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: error.message 
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
