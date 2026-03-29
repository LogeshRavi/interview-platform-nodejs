import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import interviewRoutes from "./routes/interview.routes.js";
// import { connectRedis } from "./utils/redis.js";

// connectRedis();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/interviews", interviewRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

//KTEXa24HZFBRaOOT
//interview_platform
mongoose
  .connect(
    "mongodb+srv://interview_platform:KTEXa24HZFBRaOOT@cluster0.rlfwo.mongodb.net/interviewDB",
  )
  .then(() => console.log("DB connected"))
  .catch((err) => console.log(err));

import Interview from "./models/Interview.js";

// CREATE
