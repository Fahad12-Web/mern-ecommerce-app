const router = require("express").Router();
const Product = require("../models/Product");

// Get all products
router.get("/", async (req, res) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

// Add product
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

module.exports = router;