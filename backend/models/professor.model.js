const mongoose = require("mongoose");

const professorSchema = new mongoose.Schema({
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
    designation: {
        type: String,
        required: true,
    },
    college: {
        type: String,
        required: true,
    },
}, {timestamps: true});

const Professor = mongoose.model("professor", professorSchema);

module.exports = Professor;
