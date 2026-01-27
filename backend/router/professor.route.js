const express = require("express");
const {
    handleGetAllProfessors,
    handleGetProfessorById,
    handleCreateProfessor,
    handleUpdateProfessorById,
    handleDeleteProfessorById,
} = require("../controllers/professor.controller");
const { requireAuth, requireRole } = require("../middlewares/auth.middleware");

const router = express.Router();

router.use(requireAuth, requireRole("PROFESSOR", "ADMIN", "SUPER_ADMIN"));

router.route("/").get(handleGetAllProfessors).post(handleCreateProfessor);

router
    .route("/:id")
    .get(handleGetProfessorById)
    .patch(handleUpdateProfessorById)
    .delete(handleDeleteProfessorById);

module.exports = router;
