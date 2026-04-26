const mongoose = require("mongoose");

const FollowupSchema = new mongoose.Schema({
  lead_id: { type: mongoose.Schema.Types.ObjectId, ref: "Lead" },
  followup_date: Date,
  communication_type: String,
  remarks: String,
  status: { type: String, default: "Pending" },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Followup", FollowupSchema);