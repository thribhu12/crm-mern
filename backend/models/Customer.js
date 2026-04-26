const mongoose = require("mongoose");

const CustomerSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  company: String,
  address: String,
  converted_from_lead: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Customer", CustomerSchema);