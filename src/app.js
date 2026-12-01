
const express = require('express');

const app = express();

app.use(express.json());

// Store tasks in memory
app.locals.tasks = [];

// Welcome endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the CI/CD Task Management API',
        status: 'Running'
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'Healthy',
        timestamp: new Date().toISOString()
    });
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
    res.status(200).json(app.locals.tasks);
});

// Add a new task
app.post('/api/tasks', (req, res) => {
    const { title } = req.body;

    if (!title || typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            error: 'Task title is required'
        });
    }

    const task = {
        id: app.locals.tasks.length + 1,
        title: title.trim(),
        completed: false
    };

    app.locals.tasks.push(task);

    res.status(201).json(task);
});

// Get task by ID
app.get('/api/tasks/:id', (req, res) => {
    const task = app.locals.tasks.find(
        t => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            error: 'Task not found'
        });
    }

    res.status(200).json(task);
});

module.exports = app;
