import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreateTodoRequest {
    title: string;
    description?: string;
}
export interface UpdateTodoRequest {
    id: TodoId;
    title: string;
    description?: string;
}
export interface Todo {
    id: TodoId;
    title: string;
    createdAt: bigint;
    completed: boolean;
    description?: string;
    updatedAt: bigint;
}
export type TodoId = bigint;
export interface backendInterface {
    createTodo(req: CreateTodoRequest): Promise<Todo>;
    deleteTodo(id: TodoId): Promise<boolean>;
    getTodo(id: TodoId): Promise<Todo | null>;
    listTodos(): Promise<Array<Todo>>;
    toggleTodo(id: TodoId): Promise<boolean>;
    updateTodo(req: UpdateTodoRequest): Promise<boolean>;
}
