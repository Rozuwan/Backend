const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  id: Number,
  userName: String,
});

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
