const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const studentRouter = require("./router/student.router");
const professorRouter = require("./router/professor.route");
const taRouter = require("./router/teachingAssistant.router");
const adminRouter = require("./router/admin.router");
const authRouter = require("./router/auth.router");

const PORT = 8000;
const app = express();
app.use(express.json());

mongoose
    .connect("mongodb://127.0.0.1:27017/attendance-db")
    .then(() => console.log("MongoDB Connected"))
    .catch((error) => console.log("MongoDB Error: ", error));

// Routes
app.use("/api/students", studentRouter);
app.use("/api/professors", professorRouter);
app.use("/api/teachingAssistants", taRouter);
app.use("/api/admins", adminRouter);

app.use("/auth", authRouter);

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.listen(PORT, () => console.log(`Server is running at port ${PORT}...`));
