const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

//post
router.post("/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
});

//get
router.get("/products", async (req, res) => {
  try {
    // Use req.query directly for filtering
    const products = await Product.find(req.query);

    res.status(200).json({
      success: true,
      data: products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
});

module.exports = router;