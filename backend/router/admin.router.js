const express = require("express");
const {
    handleGetAllAdmins,
    handleGetAdminById,
    handleCreateAdmin,
    handleUpdateAdminById,
    handleDeleteAdminById,
} = require("../controllers/admin.controller");

const router = express.Router();

router.route("/").get(handleGetAllAdmins).post(handleCreateAdmin);

router
    .route("/:id")
    .get(handleGetAdminById)
    .patch(handleUpdateAdminById)
    .delete(handleDeleteAdminById);

module.exports = router;
