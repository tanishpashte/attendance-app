const Professor = require("../models/professor.model");

async function handleGetAllProfessors(req, res) {
    try {
        const allProfessors = await Professor.find({});
        res.status(200).json(allProfessors);
    } catch (error) {
        console.error("Error getting all professors: ", error);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleGetProfessorById(req, res) {
    try {
        const professor = await Professor.findById(req.params.id);
        if (!professor)
            return res.status(404).json({ message: "Professor not found" });

        return res.status(200).json(professor);
    } catch (error) {
        return res.status(400).json({ message: "Invalid professor ID" });
    }
}

async function handleCreateProfessor(req, res) {
    const { firstName, lastName, email, password, department, role, college } = req.body;
        if (!email || !firstName || !college || !role || !password || !department)
            return res.status(400).json({ message: "All fields are required" });
    
        try {
            const createdProfessor = await Professor.create({
                firstName,
                lastName,
                email,
                password,
                department,
                role,
                college,
            });
            return res.status(201).json(createdProfessor);
        } catch (error) {
            console.error("Error creating Professor: ", error);
            res.status(500).json({ message: "Error creating Professor" });
        }
}

async function handleUpdateProfessorById(req, res) {
    try {
        const body = req.body;
        const professor = await Professor.findByIdAndUpdate(
            req.params.id,
            body,
        );
        if (!professor)
            return res.status(404).json({ message: "Professor not found" });

        return res
            .status(200)
            .json({ message: "Professor information changed" });
    } catch (error) {
        return res.status(400).json({ message: "Invalid professor ID" });
    }
}

async function handleDeleteProfessorById(req, res) {
    try {
        const professor = await Professor.findByIdAndDelete(req.params.id);
        if (!professor) {
            return res.status(404).json({ message: "Professor not found" });
        }
        return res
            .status(200)
            .json({ message: "Professor deleted successfully" });
    } catch (error) {
        console.log("MongoDB Error while deleting", error);
        return res.status(500).json({ message: "Server error" });
    }
}

module.exports = {
    handleGetAllProfessors,
    handleGetProfessorById,
    handleCreateProfessor,
    handleUpdateProfessorById,
    handleDeleteProfessorById,
};
