import express from "express";
import PDFDocument from "pdfkit";
import Student from "../models/Student.js";
import Marks from "../models/Marks.js";
import Subject from "../models/Subject.js";
const router = express.Router();

router.post("/", async (req, res) => {
  const student = await Student.create(req.body);
  res.json(student);
});

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// routes/studentRoutes.js
router.get("/search", async (req, res) => {
  const { q } = req.query;
  const regex = new RegExp(q, "i");

  // Try converting query to number
  const isNumeric = !isNaN(q);

  const searchConditions = [{ name: regex }];

  // Only search by rollNo if query is a number
  if (isNumeric) {
    searchConditions.push({ rollNo: Number(q) });
  }

  const students = await Student.find({ $or: searchConditions });
  res.json(students);
});



// Update student details
router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(student);
});


router.post("/result", async (req, res) => {
  try {
    const { rollNo, name } = req.body;

    if (!rollNo || !name) {
      return res.status(400).json({ message: "Roll No and Name are required" });
    }

    // 🎯 Find student (case-insensitive)
    const student = await Student.findOne({
      rollNo: Number(rollNo),
      name: { $regex: `^${name}$`, $options: "i" },
    });

    if (!student) {
      return res.status(404).json({
        message: `No student found with Roll No: ${rollNo} and Name: ${name}`,
      });
    }

    // 🧾 Fetch marks for this student and populate subjects
    const marksData = await Marks.find({ studentId: student._id }).populate("subjectId");

    if (!marksData || marksData.length === 0) {
      return res.status(404).json({ message: "No marks found for this student" });
    }

    // 🧮 Calculate total and percentage
    let totalMarksObtained = 0;
    let totalMaxMarks = 0;

    // 🧾 Create PDF document
    const doc = new PDFDocument();
    const fileName = `${student.name.replace(/\s+/g, "_")}_${student.rollNo}.pdf`;

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

    // 🧷 Header section
    doc.fontSize(20).text("Student Result", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Name: ${student.name}`);
    doc.text(`Roll No: ${student.rollNo}`);
    doc.moveDown();
    doc.text("Subjects and Marks:", { underline: true });
    doc.moveDown(0.5);

    // 🧾 Add subject-wise marks
    marksData.forEach((entry) => {
      const subjectName = entry.subjectId?.name || "Unknown Subject";
      const maxMarks = entry.subjectId?.maxMarks || 100;
      const obtained = entry.marksObtained || 0;

      totalMarksObtained += obtained;
      totalMaxMarks += maxMarks;

      doc.text(`${subjectName}: ${obtained} / ${maxMarks}`);
    });

    // 📊 Total and percentage
    const percentage = totalMaxMarks > 0 ? (totalMarksObtained / totalMaxMarks) * 100 : 0;
    const status = percentage >= 35 ? "Pass ✅" : "Fail ❌";

    doc.moveDown();
    doc.fontSize(14).text(`Total: ${totalMarksObtained} / ${totalMaxMarks}`);
    doc.text(`Percentage: ${percentage.toFixed(2)}%`);
    doc.text(`Result: ${status}`);

    doc.pipe(res);
    doc.end();
  } catch (err) {
    console.error("Error generating student result:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


export default router;
