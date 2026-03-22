const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  company: String,
  role: String,
  experience: String,
  questions: String,
  difficulty: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Interview", interviewSchema);