const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// ➕ Add or Update Cart
router.post("/add", async (req, res) => {
  const { userId, product } = req.body;
  try {
    let cart = await Cart.findOne({ userId });
    if (cart) {
      // Check if product already exists in cart
      const itemIndex = cart.items.findIndex(p => p.productId === product._id);
      if (itemIndex > -1) {
        cart.items[itemIndex].quantity += 1;
      } else {
        cart.items.push({ 
          productId: product._id, 
          name: product.name, 
          price: product.price, 
          quantity: 1 
        });
      }
      cart = await cart.save();
      return res.status(200).json(cart);
    } else {
      const newCart = await Cart.create({
        userId,
        items: [{ productId: product._id, name: product.name, price: product.price, quantity: 1 }],
      });
      return res.status(201).json(newCart);
    }
  } catch (err) {
    res.status(500).json(err);
  }
});

// 📥 Get User Cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.status(200).json(cart || { items: [] });
  } catch (err) {
    res.status(500).json(err);
  }
});

// 🗑️ Remove Item from Cart
router.delete("/remove/:userId/:productId", async (req, res) => {
  try {
    const { userId, productId } = req.params;
    let cart = await Cart.findOne({ userId });

    if (cart) {
      // String comparison ensure karne ke liye filter logic
      cart.items = cart.items.filter(item => item.productId.toString() !== productId.toString());
      await cart.save();
      res.status(200).json(cart);
    } else {
      res.status(404).json({ message: "Cart not found" });
    }
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json(err);
  }
});

module.exports = router;