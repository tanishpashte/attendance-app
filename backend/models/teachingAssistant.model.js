const mongoose = require("mongoose");

const teachingAssistantSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    department: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ["TA", "LAB_ASSISTANT"],
        required: true,
    },
    college: {
        type: String,
        required: true,
    },
}, {timestamps: true});

const TeachingAssistant = mongoose.model("teachingAssistant", teachingAssistantSchema);

module.exports = TeachingAssistant;
