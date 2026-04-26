const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/crm_system")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));
// Test route
app.get("/", (req, res) => {
  res.send("CRM Backend Running");
});
app.use("/api/leads", require("./routes/leads"));
app.use("/api/customers", require("./routes/customers"));
app.use("/api/sales", require("./routes/sales"));
app.use("/api/followups", require("./routes/followups"));
app.use("/api/dashboard", require("./routes/dashboard"));
// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
