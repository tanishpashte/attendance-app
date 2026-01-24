const TeachingAssistant = require("../models/teachingAssistant.model");

async function handleGetAllTeachingAssistants(req, res) {
    try {
        const allTeachingAssistants = await TeachingAssistant.find({});
        res.status(200).json(allTeachingAssistants);
    } catch (error) {
        console.error("Error getting all TAs: ", error);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleGetTeachingAssistantById(req, res) {
    try {
        const teachingAssistant = await TeachingAssistant.findById(
            req.params.id,
        );
        if (!teachingAssistant)
            return res.status(404).json({ message: "TA not found" });

        return res.status(200).json(teachingAssistant);
    } catch (error) {
        return res.status(400).json({ message: "Invalid TA ID" });
    }
}

async function handleCreateTeachingAssistant(req, res) {
    const teachingAssistant = req.body;
    if (
        !teachingAssistant.email ||
        !teachingAssistant.firstName ||
        !teachingAssistant.college ||
        !teachingAssistant.department ||
        !teachingAssistant.role
    )
        return res.status(400).json({ message: "All fields are required" });

    try {
        const createdTeachingAssistant = await TeachingAssistant.create({
            firstName: teachingAssistant.firstName,
            lastName: teachingAssistant.lastName,
            email: teachingAssistant.email,
            department: teachingAssistant.department,
            role: teachingAssistant.role,
            college: teachingAssistant.college,
        });
        return res.status(201).json(createdTeachingAssistant);
    } catch (error) {
        console.error("Error creating TA: ", error);
        res.status(500).json({ message: "Error creating TA" });
    }
}

async function handleUpdateTeachingAssistantById(req, res) {
    try {
        const body = req.body;
        const teachingAssistant = await TeachingAssistant.findByIdAndUpdate(
            req.params.id,
            body,
        );
        if (!teachingAssistant)
            return res.status(404).json({ message: "TA not found" });

        return res
            .status(200)
            .json({ message: "TA's information changed" });
    } catch (error) {
        return res.status(400).json({ message: "Invalid TA ID" });
    }
}

async function handleDeleteTeachingAssistantById(req, res) {
    try {
        const teachingAssistant = await TeachingAssistant.findByIdAndDelete(
            req.params.id,
        );
        if (!teachingAssistant) {
            return res.status(404).json({ message: "TA not found" });
        }
        return res
            .status(200)
            .json({ message: "TA deleted successfully" });
    } catch (error) {
        console.log("MongoDB Error while deleting", error);
        return res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    handleGetAllTeachingAssistants,
    handleGetTeachingAssistantById,
    handleCreateTeachingAssistant,
    handleUpdateTeachingAssistantById,
    handleDeleteTeachingAssistantById,
};
