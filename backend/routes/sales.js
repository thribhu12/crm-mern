const router = require("express").Router();
const Sales = require("../models/Sales");

// CREATE sale
router.post("/", async (req, res) => {
  try {
    const sale = new Sales(req.body);
    await sale.save();
    res.json(sale);
  } catch (err) {
    res.status(500).send(err);
  }
});

// GET all sales
router.get("/", async (req, res) => {
  try {
    const sales = await Sales.find().populate("customer_id");
    res.json(sales);
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;
// TOTAL SALES VALUE
router.get("/total", async (req, res) => {
  const result = await Sales.aggregate([
    {
      $group: {
        _id: null,
        total_sales: { $sum: "$deal_value" }
      }
    }
  ]);

  res.json(result);
});