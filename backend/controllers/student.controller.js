const Student = require("../models/student.models");

async function handleGetAllStudents(req, res) {
    try {
        const allStudents = await Student.find({});
        res.status(200).json(allStudents);
    } catch (error) {
        console.error("Error getting all students: ", error);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleGetStudentById(req, res) {
    try {
        const student = await Student.findById(req.params.id);
        if (!student)
            return res.status(404).json({ message: "Student not found" });

        return res.status(200).json(student);
    } catch (error) {
        return res.status(400).json({ message: "Invalid student ID" });
    }
}

async function handleCreateStudent(req, res) {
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

    try {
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
        return res.status(201).json(createdStudent);
    } catch (error) {
        console.error("Error creating student: ", error);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleUpdateStudentById(req, res) {
    try {
        const body = req.body;
        const student = await Student.findByIdAndUpdate(req.params.id, body);
        if (!student)
            return res.status(404).json({ message: "Student not found" });

        return res.status(200).json({ message: "Student information changed" });
    } catch (error) {
        return res.status(400).json({ message: "Invalid student ID" });
    }
}

async function handleDeleteStudentById(req, res) {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        return res
            .status(200)
            .json({ message: "Student deleted successfully" });
    } catch (error) {
        console.log("MongoDB Error while deleting", error);
        return res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    handleGetAllStudents,
    handleGetStudentById,
    handleCreateStudent,
    handleUpdateStudentById,
    handleDeleteStudentById,
};
