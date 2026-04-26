const mongoose = require("mongoose");

const SalesSchema = new mongoose.Schema({
  customer_id: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
  deal_value: Number,
  deal_stage: String,
  sales_person: String,
  deal_date: Date,
  notes: String
});

module.exports = mongoose.model("Sales", SalesSchema);