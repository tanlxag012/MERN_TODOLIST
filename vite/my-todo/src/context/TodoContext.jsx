// src/context/TodoContext.jsx
import { createContext, useContext, useState } from "react";

const TodoContext = createContext();

export function useTodos() {
  return useContext(TodoContext);
}

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([]);
  const dailyTodos = todos.filter(todo => todo.isDaily === true);
  const normalTodos = todos.filter(todo => !todo.isDaily);
  return (
    <TodoContext.Provider value={{ todos, setTodos, dailyTodos, normalTodos }}>
      {children}
    </TodoContext.Provider>
  );
}