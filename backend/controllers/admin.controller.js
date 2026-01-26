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
    const { firstName, lastName, email, password, role, college } = req.body;
    if (!email || !firstName || !college || !role || !password)
        return res.status(400).json({ message: "All fields are required" });

    try {
        const createdAdmin = await Admin.create({
            firstName,
            lastName,
            email,
            password,
            role,
            college,
        });
        return res.status(201).json(createdAdmin);
    } catch (error) {
        console.error("Error creating Admin: ", error);
        res.status(500).json({ message: "Error creating Admin" });
    }
}

async function handleUpdateAdminById(req, res) {
    if ("role" in req.body) {
        return res
            .status(403)
            .json({ message: "Role cannot be updated via this route" });
    }

    try {
        const admin = await Admin.findById(req.params.id);
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        const allowedUpdates = [
            "firstName",
            "lastName",
            "email",
            "college",
            "password",
        ];

        allowedUpdates.forEach((field) => {
            if (req.body[field] !== undefined) {
                admin[field] = req.body[field];
            }else{
                return res.status(400).json({ message: "Invalid field" });
            }
        });

        await admin.save();
        return res
            .status(200)
            .json({ message: "Admin's information updated successfully" });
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

async function handleUpdateAdminRole(req, res) {
    try {
        const { role } = req.body;

        if (!["ADMIN", "SUPER_ADMIN"].includes(role)) {
            return res.status(400).json({ message: "Invalid role" });
        }

        const admin = await Admin.findById(req.params.id);
        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        admin.role = role;
        await admin.save();

        return res.status(200).json({ message: "Role updated successfully" });
    } catch (error) {
        return res.status(400).json({ message: "Invalid Admin ID" });
    }
}

module.exports = {
    handleGetAllAdmins,
    handleGetAdminById,
    handleCreateAdmin,
    handleUpdateAdminById,
    handleDeleteAdminById,
    handleUpdateAdminRole,
};
