import { Todo } from '@/lib/todos';

export default function TodoList({
  todos,
  onToggleComplete,
}: {
  todos: Todo[];
  onToggleComplete: (id: number) => void;
}) {
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`px-4 py-2 rounded-lg shadow flex justify-between items-center transition ${
            todo.completed
              ? 'bg-green-100 text-gray-500 line-through'
              : 'bg-white text-black'
          }`}
        >
          <span>{todo.text}</span>
          <button
            onClick={() => onToggleComplete(todo.id)}
            className={`px-3 py-1 rounded text-white transition ${
              todo.completed ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {todo.completed ? 'Undo' : 'Complete'}
          </button>
        </li>
      ))}
    </ul>
  );
}
