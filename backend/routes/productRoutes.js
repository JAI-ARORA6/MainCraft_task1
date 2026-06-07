const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// CREATE product
router.post("/", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

// UPDATE product
router.put("/:id", async (req, res) => {
  try {
    const product =
      await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(product);
  }
  catch(err){
    res.status(500).json(err);
  }
});

// DELETE product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      message: "Deleted Successfully"
    });
  }
  catch(err){
    res.status(500).json(err);
  }
});

module.exports = router;