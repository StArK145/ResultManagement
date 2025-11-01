import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: Number, required: true },
  subjects: [
    {
      subjectName: String,
      marks: Number,
    },
  ],
});
export default mongoose.model("Student", studentSchema);
