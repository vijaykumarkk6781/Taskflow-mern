const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Local MongoDB ya MongoDB Atlas URL yahan daalein
mongoose.connect('mongodb://127.0.0.1:27017/taskflow')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

// Task Schema
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  status: { type: String, default: 'Pending' } // Pending, In Progress, Completed
});

const Task = mongoose.model('Task', taskSchema);

// API Routes
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  const newTask = new Task(req.body);
  await newTask.save();
  res.json(newTask);
});

app.put('/api/tasks/:id', async (req, res) => {
  const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
});

app.listen(5000, () => console.log('Server running on port 5000'));
