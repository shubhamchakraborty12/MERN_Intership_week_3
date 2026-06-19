const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

router.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch tasks' });
  }
});

router.post('/tasks', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Task text is required' });
    }
    const task = new Task({ text: text.trim() });
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: 'Unable to create task' });
  }
});

router.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;
    const updated = await Task.findByIdAndUpdate(
      id,
      {
        ...(text !== undefined ? { text: text.trim() } : {}),
        ...(completed !== undefined ? { completed } : {})
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Unable to update task' });
  }
});

router.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete task' });
  }
});

module.exports = router;
