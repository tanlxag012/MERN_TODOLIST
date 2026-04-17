import Todo from "./Todo";
import { deleteTodo, updateTodo, fetchTodos , toggleComplete } from "../api/fetchTodoFunc";
import { useTodos } from "../context/TodoContext";
import UpdateTaskForm from "./UpdateTaskForm";
import { useState } from "react";
const DailyTasks = () => {
  const { dailyTodos, todos, setTodos } = useTodos();
  const [editingTodo, setEditingTodo] = useState(null);
  const onDelete = async (id) => {
    const success = await deleteTodo(id);
    if (!success) return;

    setTodos(todos.filter((todo) => todo._id !== id));
  }

  const onToggle = async (id) => {
    const res = await toggleComplete(id);
    setTodos(todos.map((todo) => 
      todo._id === id ? res.data : todo
    ));
  };
  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };
  const handleUpdate = async (id, text, description, date, priority) => {
      await updateTodo(id, text, description, date, priority);
      const todos = await fetchTodos();
      setTodos(todos);
      setEditingTodo(null);
  
    }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-start">
      <h1 className="text-4xl font-bold flex items-center gap-2 mb-4">
        ⏰ Daily Tasks
      </h1>

      <ul className="relative flex flex-col gap-3">
        {dailyTodos.map((todo) => (
          <Todo
            key={todo._id}
            todo={todo}
            onDelete={onDelete}
            onToggle={onToggle}
            onEdit={handleEdit}
          />
        ))}
        {editingTodo && (
          <UpdateTaskForm
            todo={editingTodo}
            onCancel={() => setEditingTodo(null)}
            onAdd={handleUpdate}
          />
        )}
      </ul>
    </div>
  );
};

export default DailyTasks;