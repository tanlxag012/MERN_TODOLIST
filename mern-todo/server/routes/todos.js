const express = require('express');
const Todo = require('../models/Todo');
const router = express();
const auth = require("../middleware/authMiddleware");


router.use(auth);

router.get('/', async (req, res) => {
  const { date } = req.query;

  let query = { user: req.user.id };

  if (date) {
    const selectedDate = new Date(date);
    const nextDay = new Date(selectedDate);
    nextDay.setDate(selectedDate.getDate() + 1);
    query.date = { $gte: selectedDate, $lt: nextDay };
  }
  const todos = await Todo.find(query).sort({ date: 1 });
  res.json(todos);
});

router.get('/daily', async (req, res) => {   
    const todos = await Todo.find({
        user: req.user.id,
        isDaily: true
    }).sort({ date: 1 });
    res.json(todos);
});

router.post("/", async (req,res) => {
    const {text, description, date, priority, isDaily} = req.body;
    const newTodo = new Todo(
        {
            text, 
            description,
            date: new Date(date), 
            priority,
            user : req.user.id,
            isDaily
        });
    await newTodo.save();
    res.json(newTodo);
})

router.delete("/:id", async (req,res) => {
    const todo = await Todo.findById(req.params.id);
    if(!todo) {
        res.json("Todo không tồn tại");
    }
    if(todo.user.toString() !== req.user.id) {
        res.json("User không có quyền xóa Todo này");
    }
    await todo.deleteOne();

    res.json({message: " Todo Deleted"});
})

router.put('/:id', async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if(!todo) {
        res.json("Todo không tồn tại");
    }
    if(todo.user.toString() !== req.user.id) {
        res.json("User không có thay đổi Todo này");
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});

router.put('/edit/:id', async (req, res) => {
  const { text, description, date, priority } = req.body;
  const todo = await Todo.findById(req.params.id);
    if (!todo) {
        res.json("Todo không tồn tại");
    }
    if (todo.user.toString() !== req.user.id) {
        res.json("User không có thay đổi Todo này");
    }
    todo.text = text;
    todo.description = description;
    todo.date = new Date(date);
    todo.priority = priority;
    await todo.save();
    res.json(todo);
});

module.exports = router;