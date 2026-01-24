const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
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
        role: {
            type: String,
            enum: ["SUPER_ADMIN", "ADMIN"],
            default: "ADMIN",
        },
        college: {
            type: String,
            required: true,
        },
    },
    { timestamps: true },
);

const Admin = mongoose.model("admin", adminSchema);

module.exports = Admin;
