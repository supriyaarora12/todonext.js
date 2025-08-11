interface TodoListProps {
  todos: string[];
}

export default function TodoList({ todos }: TodoListProps) {
  return (
    <ul className="space-y-3 mt-6">
      {todos.map((todo, index) => (
        <li
          key={index}
          className="bg-grey p-4 rounded-xl shadow-sm hover:shadow-md transition"
        >
          {todo}
        </li>
      ))}
    </ul>
  );
}
