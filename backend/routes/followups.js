const router = require("express").Router();
const Followup = require("../models/Followup");

// CREATE follow-up
router.post("/", async (req, res) => {
  try {
    const data = new Followup(req.body);
    await data.save();
    res.json(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// GET all follow-ups
router.get("/", async (req, res) => {
  try {
    const data = await Followup.find().populate("lead_id");
    res.json(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

module.exports = router;