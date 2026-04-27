
const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || price == null) {
      return res.status(400).json({ msg: "All fields required" });
    }

    if (price < 0) {
      return res.status(400).json({ msg: "Invalid price" });
    }

    const product = await Product.create({
      name,
      price,
      user: req.user.id
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getProducts = async (req, res) => {
  const products = await Product.find()
    .populate("user", "name email")
    .select("name price user") 
    .lean(); 

  res.json(products);
};


exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!product) {
    return res.status(404).json({ msg: "Not found" });
  }

  res.json(product);
};


exports.deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    return res.status(404).json({ msg: "Not found" });
  }

  res.json({ msg: "Deleted successfully" });
};