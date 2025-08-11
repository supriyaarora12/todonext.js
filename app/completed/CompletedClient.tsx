"use client";

import React from "react";
import TodoList from "../components/TodoList";
import { useTodos } from "../context/TodoContext";

export default function CompletedClient() {
  const { todos, toggleTodo } = useTodos();

  // Filter only completed todos
  const completedTodos = todos.filter((todo) => todo.completed);

  return (
    <div className="p-6 bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-white">Completed Todos</h1>
      <TodoList todos={completedTodos} onToggleComplete={toggleTodo} />
    </div>
  );
}
