import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
  company: String,
  role: String,
  experience: String,
  questions: String,
  difficulty: String,
  createdBy: {
    name: String,
    email: String,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  upvotes: {
  type: Number,
  default: 0,
},
upvotedBy: [
  {
    type: String, // store user uid/email
  },
],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Interview", interviewSchema);
