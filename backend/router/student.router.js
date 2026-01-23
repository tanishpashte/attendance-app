const express = require("express");
const {
    handleGetAllStudents,
    handleGetStudentById,
    handleCreateStudent,
    handleUpdateStudentById,
    handleDeleteStudentById,
} = require("../controllers/student.controller");

const router = express.Router();

router.route("/").get(handleGetAllStudents).post(handleCreateStudent);

router
    .route("/:id")
    .get(handleGetStudentById)
    .patch(handleUpdateStudentById)
    .delete(handleDeleteStudentById);

module.exports = router;
