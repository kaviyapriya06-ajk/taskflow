import type { Todo, backendInterface } from "../backend";

const sampleTodos = [
  {
    id: BigInt(1),
    title: "Finalize Q3 Marketing Strategy presentation",
    description: undefined,
    completed: false,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
  {
    id: BigInt(2),
    title: "Schedule kickoff meeting with design team",
    description: undefined,
    completed: false,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
  {
    id: BigInt(3),
    title: "Review website analytics report",
    description: undefined,
    completed: true,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
  {
    id: BigInt(4),
    title: "Draft blog post on minimal productivity tips",
    description: undefined,
    completed: false,
    createdAt: BigInt(Date.now()),
    updatedAt: BigInt(Date.now()),
  },
];

let todos: Todo[] = [...sampleTodos];
let nextId = BigInt(5);

export const mockBackend: backendInterface = {
  listTodos: async () => [...todos],

  createTodo: async (req) => {
    const todo = {
      id: nextId++,
      title: req.title,
      description: req.description,
      completed: false,
      createdAt: BigInt(Date.now()),
      updatedAt: BigInt(Date.now()),
    };
    todos.push(todo);
    return todo;
  },

  getTodo: async (id) => {
    return todos.find((t) => t.id === id) ?? null;
  },

  toggleTodo: async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return false;
    todo.completed = !todo.completed;
    todo.updatedAt = BigInt(Date.now());
    return true;
  },

  updateTodo: async (req) => {
    const todo = todos.find((t) => t.id === req.id);
    if (!todo) return false;
    todo.title = req.title;
    if (req.description !== undefined) todo.description = req.description;
    todo.updatedAt = BigInt(Date.now());
    return true;
  },

  deleteTodo: async (id) => {
    const idx = todos.findIndex((t) => t.id === id);
    if (idx === -1) return false;
    todos.splice(idx, 1);
    return true;
  },
};
