const express = require("express");
const mongoose = require("mongoose");

const PORT = 8000;

const app = express();
mongoose
    .connect("mongodb://127.0.0.1:27017/attendance-db")
    .then(() => console.log("MongoDB Connected"))
    .catch((error) => console.log("MongoDB Error: ", error));

app.get("/", (req, res) => {
    res.send("Home Page");
});

app.listen(PORT, () => console.log(`Server is running at port ${PORT}...`));
