const express = require("express");
const {
    handleGetAllAdmins,
    handleGetAdminById,
    handleCreateAdmin,
    handleUpdateAdminById,
    handleDeleteAdminById,
    handleUpdateAdminRole,
} = require("../controllers/admin.controller");
const { requireAuth, requireRole } = require("../middlewares/auth.middleware");

const router = express.Router();

router
    .route("/")
    .get(requireAuth, requireRole("ADMIN", "SUPER_ADMIN"), handleGetAllAdmins)
    .post(requireAuth, requireRole("SUPER_ADMIN"), handleCreateAdmin);

router
    .route("/:id")
    .get(requireAuth, requireRole("ADMIN", "SUPER_ADMIN"), handleGetAdminById)
    .patch(
        requireAuth,
        requireRole("ADMIN", "SUPER_ADMIN"),
        handleUpdateAdminById,
    )
    .delete(requireAuth, requireRole("SUPER_ADMIN"), handleDeleteAdminById);

router.patch(
    "/:id/role",
    requireAuth,
    requireRole("SUPER_ADMIN"),
    handleUpdateAdminRole,
);

module.exports = router;
