const express = require("express");
const router = express.Router();
const University = require("../models/University");

router.get("/", async (req, res) => {
  const universities = await University.find();
  res.render("universities", { universities });
});

router.get("/create", (req, res) => {
  res.render("createUniversity");
});

router.post("/", async (req, res) => {
  const { name, address } = req.body;
  await University.create({ name, address });
  res.redirect("/universities");
});

module.exports = router;