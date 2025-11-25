const express = require("express");
const router = express.Router();
const Faculty = require("../models/Faculty");
const University = require("../models/University");

router.get("/", async (req, res) => {
  const faculties = await Faculty.find().populate("university");
  res.render("faculties", { faculties });
});

router.get("/create", async (req, res) => {
  const universities = await University.find();
  res.render("createFaculty", { universities });
});

router.post("/", async (req, res) => {
  const { name, address, university } = req.body;
  await Faculty.create({ name, address, university });
  res.redirect("/faculties");
});

router.get("/:id/edit", async (req, res) => {
  const faculty = await Faculty.findById(req.params.id);
  const universities = await University.find();

  res.render("editFaculty", { faculty, universities });
});

router.post("/:id", async (req, res) => {
  const { name, address, university } = req.body;
  await Faculty.findByIdAndUpdate(req.params.id, { name, address, university });
  res.redirect("/faculties");
});

router.post("/:id/delete", async (req, res) => {
  await Faculty.findByIdAndDelete(req.params.id);
  res.redirect("/faculties");
});

module.exports = router;