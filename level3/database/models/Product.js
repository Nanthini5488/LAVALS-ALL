
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    index: true   // indexing
  },
  price: {
    type: Number,
    required: true,
    min: 0,
    index: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true });

productSchema.index({ name: 1, price: -1 });

module.exports = mongoose.model("Product", productSchema);