const router = require("express").Router();

const Lead = require("../models/Lead");
const Customer = require("../models/Customer");
const Sales = require("../models/Sales");
const Followup = require("../models/Followup");

router.get("/", async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const totalCustomers = await Customer.countDocuments();

    const salesAgg = await Sales.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$deal_value" }
        }
      }
    ]);

    const totalSales = salesAgg[0]?.total || 0;

    const pendingFollowups = await Followup.countDocuments({
      status: "Pending"
    });

    res.json({
      totalLeads,
      totalCustomers,
      totalSales,
      pendingFollowups
    });

  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;