const mongoose = require("mongoose");

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  university: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "University",
    required: true
  }
});

module.exports = mongoose.model("Faculty", facultySchema);