import { React, useEffect, useRef, useState } from "react";
import {  fetchTodos,deleteTodo,toggleComplete, updateTodo } from "../api/fetchTodoFunc";
import Todo from "./Todo";
import UpdateTaskForm from "./UpdateTaskForm";
import { useTodos } from "../context/TodoContext";

export default function Upcoming() {
  const {todos, setTodos, normalTodos } = useTodos();
  const [editingTodo, setEditingTodo] = useState(null);
  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };
  const handleUpdate = async (id, text, description, date, priority) => {
    await updateTodo(id, text, description, date, priority);
    const todos = await fetchTodos();
    setTodos(todos);
    setEditingTodo(null);

  }
  useEffect(() => {
    const fetchData = async () => {
      const todos = await fetchTodos();
      setTodos(todos);
    };
    fetchData();
  }, []);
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
    <div className=" min-h-screen bg-gray-900 text-white p-8 flex flex-col items-start">
      <h1 className="text-4xl font-bold flex items-center gap-2 mb-4">
        📅 Upcoming
      </h1>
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
}