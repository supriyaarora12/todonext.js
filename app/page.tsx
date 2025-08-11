"use client";

import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState<string[]>([]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = () => {
    if (newTodo.trim() === "") return;
    setTodos([...todos, newTodo]);
    setNewTodo("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-grey-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-md shadow-xl rounded-2xl w-full max-w-md p-6">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">Todo App</h1>

        {/* Input field */}
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 p-3 rounded-lg border border-white/30 bg-white/30 text-grey placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-indigo-100 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="mt-6 space-y-3">
          {todos.map((todo, index) => (
            <li
              key={index}
              className="p-3 bg-grey/30 rounded-lg text-white shadow"
            >
              {todo}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
