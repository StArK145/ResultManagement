import express from "express";
import Marks from "../models/Marks.js";
const router = express.Router();

router.post("/", async (req, res) => {
  const marks = await Marks.create(req.body);
  res.json(marks);
});

router.get("/", async (req, res) => {
  const marks = await Marks.find().populate("studentId subjectId");
  res.json(marks);
});

export default router;
