const router = require("express").Router();
const Customer = require("../models/Customer");

// CREATE customer
router.post("/", async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.json(customer);
  } catch (err) {
    res.status(500).send(err);
  }
});

// GET all customers
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find().sort({ created_at: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;