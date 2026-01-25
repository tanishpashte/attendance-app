const express = require("express");
const {
    handleGetAllAdmins,
    handleGetAdminById,
    handleCreateAdmin,
    handleUpdateAdminById,
    handleDeleteAdminById,
} = require("../controllers/admin.controller");
const requireAuth = require("../middlewares/auth.middleware");

const router = express.Router();

router
    .route("/")
    .get(requireAuth, handleGetAllAdmins)
    .post(requireAuth, handleCreateAdmin);

router
    .route("/:id")
    .get(requireAuth, handleGetAdminById)
    .patch(requireAuth, handleUpdateAdminById)
    .delete(requireAuth, handleDeleteAdminById);

module.exports = router;
