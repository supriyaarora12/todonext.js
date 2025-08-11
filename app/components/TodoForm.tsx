"use client";
import { useState, useEffect } from "react";

interface TodoFormProps {
  onAddTodo: (todo: string) => void;
  editTodo?: string;
}

export default function TodoForm({ onAddTodo, editTodo }: TodoFormProps) {
  const [input, setInput] = useState("");

  useEffect(() => {
    setInput(editTodo || "");
  }, [editTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAddTodo(input.trim());
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo..."
        className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
      <button
        type="submit"
        className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
      >
        {editTodo ? "Update" : "Add"}
      </button>
    </form>
  );
}
