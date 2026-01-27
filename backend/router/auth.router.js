const express = require("express");
const { handleAdminLogin, handleProfessorLogin } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/admin/login", handleAdminLogin);
router.post("/professor/login", handleProfessorLogin);

module.exports = router;
