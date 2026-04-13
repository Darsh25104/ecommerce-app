const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

// ✅ POST /api/payment/checkout
// protect means only logged-in users can pay
router.post("/checkout", protect, (req, res) => {
  const { cartItems, totalAmount, cardDetails } = req.body;

  // This is a MOCKUP — no real payment is processed
  // In real life you would call Stripe or Razorpay here

  if (!cardDetails || !cardDetails.number || !cardDetails.expiry || !cardDetails.cvv) {
    return res.status(400).json({ message: "Card details are missing" });
  }

  // Simulate success
  res.json({
    success: true,
    message: "✅ Payment successful (mockup)",
    orderId: "ORD-" + Math.floor(Math.random() * 1000000),
    totalAmount,
    itemsPurchased: cartItems.length,
  });
});

module.exports = router;