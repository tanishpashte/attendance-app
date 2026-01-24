const express = require("express");
const {
    handleGetAllProfessors,
    handleGetProfessorById,
    handleCreateProfessor,
    handleUpdateProfessorById,
    handleDeleteProfessorById,
} = require("../controllers/professor.controller");

const router = express.Router();

router.route("/").get(handleGetAllProfessors).post(handleCreateProfessor);

router
    .route("/:id")
    .get(handleGetProfessorById)
    .patch(handleUpdateProfessorById)
    .delete(handleDeleteProfessorById);

module.exports = router;
