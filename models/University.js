const mongoose = require("mongoose");

const universitySchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String }
});

module.exports = mongoose.model("University", universitySchema);