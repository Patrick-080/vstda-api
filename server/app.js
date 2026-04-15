const express = require('express');
let bodyParser = require('body-parser');
const morgan = require('morgan');

const app = express();
app.use(bodyParser.json());
let todoItems =   [
        {
            todoItemId: 0,
            name: 'an item',
            priority: 3,
            completed: false
        },
        {
            todoItemId: 1,
            name: 'another item',
            priority: 2,
            completed: false
        },
        {
            todoItemId: 2,
            name: 'a done item',
            priority: 1,
            completed: true
        }
    ];
    app.get('/', (req, res) => {
        res.json({            status: 'ok'});
    });
    app.get('/api/TodoItems', (req, res) => {
        res.json(todoItems);
    });
    app.get('/api/TodoItems/:id', (req, res) => {
        const id = parseInt(req.params.id);
        const todoItem = todoItems.find(item => item.todoItemId === id);
        if (todoItem) {
            res.json(todoItem);
        } else {
            res.status(404).json({ error: 'TodoItem not found' });
        }
    });
    app.post('/api/TodoItems', (req, res) => {
    const newItem = req.body;
    todoItems.push(newItem);
    res.status(201).json(newItem);
});
app.delete('/api/TodoItems/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = todoItems.findIndex(item => item.todoItemId === id);
    if (index !== -1) {
        const deletedItem = todoItems.splice(index, 1);
        res.status(200).json(deletedItem[0]);
    } else {
        res.status(404).json({ error: 'TodoItem not found' });
    }
});

module.exports = app;
