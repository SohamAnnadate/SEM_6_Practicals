
const express = require('express');

const app = express();
const PORT = 3000;

// Step 1: Middleware
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Step 2: Sample student data
let students = [
    { id: 1, name: "Soham", age: 21, course: "IT" },
    { id: 2, name: "Rahul", age: 20, course: "CS" }
];

// Step 3: Home route
app.get('/', (req, res) => {
    res.send("Welcome to Student Information System");
});

// Step 4: Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// Step 5: Get student by ID
app.get('/students/:id', (req, res) => {
    const student = students.find(
        s => s.id === parseInt(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// Step 6: Add new student
app.post('/students', (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age,
        course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// Step 7: Update student
app.put('/students/:id', (req, res) => {
    const student = students.find(
        s => s.id === parseInt(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name || student.name;
    student.age = req.body.age || student.age;
    student.course = req.body.course || student.course;

    res.json({
        message: "Student updated successfully",
        student
    });
});

// Step 8: Delete student
app.delete('/students/:id', (req, res) => {
    const index = students.findIndex(
        s => s.id === parseInt(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.json({
        message: "Student deleted successfully"
    });
});

// Step 9: Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Step 10: Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Step 11: Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
