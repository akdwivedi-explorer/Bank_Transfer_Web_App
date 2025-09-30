const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["customer", "admin"], default: "customer" },
  balance: { type: Number, default: 10000 },
  // Include the profile picture path in the database
  profilePicturePath: { type: String, default: "" }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
