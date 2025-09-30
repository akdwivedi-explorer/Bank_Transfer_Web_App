const express = require("express");
const mongoose = require("mongoose");
const User = require("../models/User");
const Transaction = require("../models/Transaction");
const authenticateJWT = require("./authMiddleware");

const router = express.Router();

// GET a list of other customers to send money to
router.get("/users", authenticateJWT, async (req, res) => {
  try {
    const users = await User.find({
      role: "customer",
      _id: { $ne: req.user.userId },
    }).select("name _id");
    res.json(users);
  } catch (e) {
    res.status(500).json({ message: "Server error fetching users" });
  }
});

// POST to handle the money transfer between users
router.post("/transfer", authenticateJWT, async (req, res) => {
  const { recipientId, amount } = req.body;
  const senderId = req.user.userId;

  if (!recipientId || !amount || Number(amount) <= 0) {
    return res.status(400).json({ message: "Valid recipient and amount are required." });
  }

  const transferAmount = Number(amount);
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const sender = await User.findById(senderId).session(session);
    if (!sender || sender.balance < transferAmount) {
      throw new Error("Insufficient balance or sender not found.");
    }

    const recipient = await User.findById(recipientId).session(session);
    if (!recipient) {
      throw new Error("Recipient not found.");
    }

    // Perform the transfer
    sender.balance -= transferAmount;
    recipient.balance += transferAmount;

    // Create the transaction log entry
    const transaction = new Transaction({
      senderId: sender._id,
      recipientId: recipient._id,
      amount: transferAmount,
    });

    await sender.save({ session });
    await recipient.save({ session });
    await transaction.save({ session }); // Save the log

    await session.commitTransaction();

    res.json({
      message: "Transfer successful!",
      newBalance: sender.balance,
    });
  } catch (error) {
    await session.abortTransaction();
    res.status(400).json({ message: error.message || "Transfer failed." });
  } finally {
    session.endSession();
  }
});

// GET all transaction logs for the admin dashboard
router.get("/transactions", authenticateJWT, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admins only." });
  }

  try {
    const transactions = await Transaction.find()
      .sort({ createdAt: -1 })
      .populate("senderId", "name email")
      .populate("recipientId", "name email");

    res.json(transactions);
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server error fetching transactions." });
  }
});

module.exports = router;
