const express = require("express");
const { handleAdminLogin } = require("../controllers/auth.controller");

const router = express.Router();

router.post("/admin/login", handleAdminLogin);

module.exports = router;
