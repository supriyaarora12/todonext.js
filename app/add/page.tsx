"use client";

import { useTodos } from "../context/TodoContext";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddTodoPage() {
  const { addTodo } = useTodos();
  const router = useRouter();
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;

    addTodo(text.trim());
    setText("");
    router.push("/"); // redirect back to main page or wherever
  }

  return (
    <form onSubmit={handleSubmit} className="p-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="New todo"
        className="border p-2 rounded mr-2"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Todo
      </button>
    </form>
  );
}
