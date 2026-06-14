const express = require("express");

const app = express();

app.use(express.json());

let students = [
    {
        id: 1,
        name: "Noori"
    }
];

// GET endpoint
app.get("/students", (req, res) => {
    res.json(students);
});

// POST endpoint
app.post("/students", (req, res) => {

    const { name } = req.body;

    // validation
    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const newStudent = {
        id: students.length + 1,
        name
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added",
        student: newStudent
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});