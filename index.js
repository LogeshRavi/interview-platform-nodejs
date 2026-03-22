const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});

//KTEXa24HZFBRaOOT
//interview_platform
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

const Interview = require("./models/Interview");

// CREATE
app.post("/interviews", async (req, res) => {
  try {
    const interview = new Interview(req.body);
    await interview.save();
    res.json(interview);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// GET API with search
app.get("/interviews", async (req, res) => {
  const { company } = req.query;
  console.log("Query:", req.query);

  let filter = {};

  if (company) {
    filter.company = { $regex: company, $options: "i" }; // case-insensitive
  }

  const data = await Interview.find(filter).sort({ createdAt: -1 });

  res.json(data);
});
