const Product = require("../models/Product");


exports.createProduct = async (req, res) => {
  try {
    const data = await Product.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


exports.getProducts = async (req, res) => {
  try {
    const data = await Product.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getProductById = async (req, res) => {
  try {
    const data = await Product.findById(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Not Found" });
    }

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};


exports.updateProduct = async (req, res) => {
  try {
    const data = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!data) {
      return res.status(404).json({ message: "Not Found" });
    }

    res.json(data);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const data = await Product.findByIdAndDelete(req.params.id);

    if (!data) {
      return res.status(404).json({ message: "Not Found" });
    }

    res.json({ message: "Deleted Successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
};