import { useEffect, useState } from "react";
import Todo from "./Todo";
import { fetchTodos, addTodo, deleteTodo, toggleComplete,updateTodo } from "../api/fetchTodoFunc";
import AddTaskForm from "./AddTaskForm";
import UpdateTaskForm from "./UpdateTaskForm";
import "react-datepicker/dist/react-datepicker.css";
import { useTodos } from "../context/TodoContext";

const TodoList = () => {
  const { todos, setTodos, normalTodos } = useTodos();
  const [showForm, setShowForm] = useState(false);
  const today = new Date();
  const isDay = (today.getHours()) > 6 && (today.getHours()) < 18;
  
  const [editingTodo, setEditingTodo] = useState(null);

  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleUpdate = async (id, newText, newDescription, newDate, newPriority) => {
    await updateTodo(id, newText, newDescription, newDate, newPriority); // gọi API cập nhật
    const todos = await fetchTodos(today); // lấy lại danh sách
    setTodos(todos);
    setEditingTodo(null);
  };
  useEffect(() => {
    const fetchData = async () => {
      const todos = await fetchTodos(today);
      setTodos(todos);
    };
    fetchData();
  }, []);


  const onAdd = async (text, description, date, priority, isDaily) => {
    await addTodo(text, description, date, priority, isDaily);
    // Gọi lại fetchTodos để lấy danh sách mới nhất
    const todos = await fetchTodos(today);
    setTodos(todos);
    setShowForm(false);
  }
  const onDelete = async (id) => {
    const success = await deleteTodo(id);
    if (!success) return;

    setTodos(todos.filter((todo) => todo._id !== id));
  }
  const onToggle = async (id) => {
    const res = await toggleComplete(id);
    setTodos(todos.map((todo) => todo._id === id ? res.data : todo));
  }
  return (
    
<div className="min-h-screen bg-gray-900 text-white p-8 flex flex-col items-start">
      <h1 className="text-4xl font-bold flex items-center gap-2 mb-4">
        {isDay ? '☀️' :'🌙'} Today
      </h1>
 <button
        onClick={() => setShowForm(true)}
        className="mt-5 mb-5 text-white-500 flex items-center gap-2 hover:opacity-70"
      >
        <span className="text-xl ">➕ Add task</span> 
      </button>

      {showForm && (
        <AddTaskForm
          onCancel={() => setShowForm(false)}
          onAdd={onAdd}
        />
      )}
      
      {/* Danh sách todos */}
      <ul className="relative flex flex-col gap-3">
        {normalTodos.map((todo) => (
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

export default TodoList;
