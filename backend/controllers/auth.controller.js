const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../models/admin.model");
const Professor = require("../models/professor.model");

async function handleAdminLogin(req, res) {
    try {
        const { email, password } = req.body;

        const admin = await Admin.findOne({ email });
        if (!admin)
            return res.status(401).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch)
            return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            { id: admin._id, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" },
        );

        return res.status(200).json(token);
    } catch (error) {
        console.error("Admin login error: ", error);
        return res.status(500).json({ message: "Server error" });
    }
}

async function handleProfessorLogin(req, res) {
    try {
        const { email, password } = req.body;

        const professor = await Professor.findOne({ email });
        if (!professor)
            return res.status(401).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, professor.password);
        if (!isMatch)
            return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            { id: professor._id, role: "PROFESSOR" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" },
        );

        return res.status(200).json(token);
    } catch (error) {
        console.error("Professor login error: ", error);
        return res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    handleAdminLogin,
    handleProfessorLogin,
};
