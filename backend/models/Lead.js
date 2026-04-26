const mongoose = require("mongoose");

const LeadSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  source: String,
  status: { type: String, default: "New" },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Lead", LeadSchema);