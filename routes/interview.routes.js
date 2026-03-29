import express from "express";
import * as controller from "../controllers/interview.controller.js";

const router = express.Router();

router.get("/", controller.getAll);
router.get("/company/:name", controller.getByCompany);
router.post("/", controller.create);
router.get("/user/:email", controller.getByUser);
router.delete("/:id", controller.remove);
router.post("/upvote/:id", controller.toggleUpvote);

export default router;