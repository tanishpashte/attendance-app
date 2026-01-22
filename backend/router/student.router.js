const express = require("express");
const Student = require("../models/student.models");

const router = express.Router();

// Get all students
router.get("/", async (req, res) => {
    const allStudents = await Student.find({});
    res.json(allStudents);
});

// Create a new student
router.post("/", async (req, res) => {
    const student = req.body;
    if (
        !student.firstName ||
        !student.email ||
        !student.college ||
        !student.department ||
        !student.year ||
        !student.semester
    )
        return res.status(400).json({ message: "All fields are required" });

    const createdStudent = await Student.create({
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        department: student.department,
        branch: student.branch,
        college: student.college,
        year: student.year,
        semester: student.semester,
    });
    // console.log("Student added: ", createdStudent);
    return res.status(201).json({ message: "Success" });
});

module.exports = router;
