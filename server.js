const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
require("dotenv").config();

const universityRoutes = require("./routes/universityRoutes");
const facultyRoutes = require("./routes/facultyRoutes");

const app = express();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB error:", err));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/universities", universityRoutes);
app.use("/faculties", facultyRoutes);

app.get("/", (req, res) => {
  res.render("index");
});

app.listen(process.env.PORT, () =>
  console.log(`Server running at http://localhost:${process.env.PORT}`)
);