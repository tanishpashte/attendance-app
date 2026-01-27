const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const professorSchema = new mongoose.Schema(
    {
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
        password: {
            type: String,
            required: true,
        },
        department: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            default: "PROFESSOR",
            immutable: true,
        },
        college: {
            type: String,
            required: true,
        },
    },
    { timestamps: true },
);

professorSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

const Professor = mongoose.model("professor", professorSchema);

module.exports = Professor;
