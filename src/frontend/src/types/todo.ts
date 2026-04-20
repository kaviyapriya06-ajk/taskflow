export interface Todo {
  id: bigint;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: bigint;
  updatedAt: bigint;
}

export interface CreateTodoRequest {
  title: string;
  description?: string;
}

export interface UpdateTodoRequest {
  id: bigint;
  title: string;
  description?: string;
}

export type FilterStatus = "all" | "active" | "completed";
