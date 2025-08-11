"use client";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Pagination from "./components/Pagination";
import { useTodos } from "./context/TodoContext";


export default function HomeClient({ currentPage }: { currentPage: number }) {
  const { todos, toggleTodo, addTodo } = useTodos();

  const perPage = 3;
  const start = (currentPage - 1) * perPage;
  const paginated = todos.slice(start, start + perPage);

  return (
    <div className="p-6 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-white">All Todos</h1>

      <TodoForm onAddTodo={addTodo} />
      <TodoList todos={paginated} onToggleComplete={toggleTodo} />
      <Pagination total={todos.length} perPage={perPage} currentPage={currentPage} />
    </div>
  );
}
