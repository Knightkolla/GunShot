const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Student = require('./models/Student');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/collegeDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.log('DB error:', err.message));

// CREATE
app.post('/api/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message }); // validation error
  }
});

// READ all
app.get('/api/students', async (req, res) => {
  const students = await Student.find().sort('usn');
  res.json(students);
});

// READ one
app.get('/api/students/:id', async (req, res) => {
  try {
    const s = await Student.findById(req.params.id);
    s ? res.json(s) : res.status(404).json({ error: 'Not found' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// UPDATE (runValidators keeps schema rules active on update)
app.put('/api/students/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndUpdate(req.params.id,
      req.body, { new: true, runValidators: true });
    s ? res.json(s) : res.status(404).json({ error: 'Not found' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// DELETE
app.delete('/api/students/:id', async (req, res) => {
  try {
    const s = await Student.findByIdAndDelete(req.params.id);
    s ? res.json({ message: 'Deleted' })
      : res.status(404).json({ error: 'Not found' });
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.listen(5001, () =>
  console.log('Express API listening on port 5001'));
