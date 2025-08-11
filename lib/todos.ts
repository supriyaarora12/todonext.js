export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

let todos: Todo[] = [
  { id: 1, text: "Learn Next.js", completed: true },
  { id: 2, text: "Style with Tailwind", completed: true },
  { id: 3, text: "Build a TODO App", completed: false },
  { id: 4, text: "Add Pagination", completed: false },
  { id: 5, text: "Create Navbar", completed: false },
  { id: 6, text: "Test the app", completed: false },
];

export function getTodos() {
  return todos;
}

export function addTodo(text: string) {
  todos.push({ id: Date.now(), text, completed: false });
}

export function getCompletedTodos() {
  return todos.filter(t => t.completed);
}
