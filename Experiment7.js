
const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'Mayuri', course: 'CSE' },
    { id: 2, name: 'Priya', course: 'CSE' }
];

// GET - Display all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add student
app.post('/students', (req, res) => {
    const student = req.body;
    students.push(student);
    res.json({ message: 'Student added successfully', student });
});

// PUT - Update student
app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id == req.params.id);

    if (!student) {
        return res.status(404).send('Student not found');
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({ message: 'Student updated', student });
});

// DELETE - Delete student
app.delete('/students/:id', (req, res) => {
    students = students.filter(s => s.id != req.params.id);
    res.json({ message: 'Student deleted successfully' });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});