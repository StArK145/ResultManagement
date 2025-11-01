import express from "express";
import Subject from "../models/Subject.js";
const router = express.Router();

router.post("/", async (req, res) => {
  const subject = await Subject.create(req.body);
  res.json(subject);
});

router.get("/", async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects);
});

export default router;
