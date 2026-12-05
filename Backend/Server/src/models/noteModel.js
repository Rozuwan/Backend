const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  id: Number,
  description: String,
});

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;
