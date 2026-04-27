const User = require("../models/User");
const Product = require("../models/Product");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {
  Query: {
    getProducts: async () => {
      return await Product.find().populate("user").lean(); // optimized
    }
  },

  Mutation: {
    register: async (_, { name, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      await User.create({ name, email, password: hashed });
      return "User Registered";
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });
      if (!user) throw new Error("User not found");

      const match = await bcrypt.compare(password, user.password);
      if (!match) throw new Error("Wrong password");

      return jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    },

    addProduct: async (_, { name, price }, context) => {
      if (!context.user) throw new Error("Unauthorized");

      return await Product.create({
        name,
        price,
        user: context.user.id
      });
    }
  }
};