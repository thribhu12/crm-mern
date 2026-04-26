const router = require("express").Router();
const Lead = require("../models/Lead");

// CREATE lead
router.post("/", async (req, res) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.json(lead);
  } catch (err) {
    res.status(500).send(err);
  }
});

// GET all leads
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ created_at: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;
const Customer = require("../models/Customer");

// Convert lead to customer
router.post("/convert/:id", async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) return res.status(404).send("Lead not found");

    const customer = new Customer({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: "Default Company",
      address: "Not provided",
      converted_from_lead: lead._id
    });

    await customer.save();

    // optional: update lead status
    lead.status = "Converted";
    await lead.save();

    res.json({ message: "Lead converted", customer });

  } catch (err) {
    res.status(500).send(err);
  }
});