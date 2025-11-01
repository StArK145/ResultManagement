import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
  name: String,
  maxMarks: Number,
});

export default mongoose.model("Subject", subjectSchema);
