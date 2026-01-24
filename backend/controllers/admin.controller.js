const Admin = require("../models/admin.model");

async function handleGetAllAdmins(req, res) {
    try {
        const allAdmins = await Admin.find({});
        res.status(200).json(allAdmins);
    } catch (error) {
        console.error("Error getting all admins: ", error);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleGetAdminById(req, res) {
    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        return res.status(200).json(admin);
    } catch (error) {
        return res.status(400).json({ message: "Invalid Admin ID" });
    }
}

async function handleCreateAdmin(req, res) {
    const admin = req.body;
    if (!admin.email || !admin.firstName || !admin.college || !admin.role)
        return res.status(400).json({ message: "All fields are required" });

    try {
        const createdAdmin = await Admin.create({
            firstName: admin.firstName,
            lastName: admin.lastName,
            email: admin.email,
            department: admin.department,
            role: admin.role,
            college: admin.college,
        });
        return res.status(201).json(createdAdmin);
    } catch (error) {
        console.error("Error creating Admin: ", error);
        res.status(500).json({ message: "Error creating Admin" });
    }
}

async function handleUpdateAdminById(req, res) {
    try {
        const body = req.body;
        const admin = await Admin.findByIdAndUpdate(req.params.id, body);
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        return res.status(200).json({ message: "Admin's information changed" });
    } catch (error) {
        return res.status(400).json({ message: "Invalid Admin ID" });
    }
}

async function handleDeleteAdminById(req, res) {
    try {
        const admin = await Admin.findByIdAndDelete(req.params.id);
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }
        return res.status(200).json({ message: "Admin deleted successfully" });
    } catch (error) {
        console.log("MongoDB Error while deleting", error);
        return res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    handleGetAllAdmins,
    handleGetAdminById,
    handleCreateAdmin,
    handleUpdateAdminById,
    handleDeleteAdminById,
};
