import { createActor } from "@/backend";
import type { CreateTodoRequest, UpdateTodoRequest } from "@/types/todo";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const QUERY_KEY = ["todos"] as const;

export function useTodos() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTodos();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTodo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateTodoRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createTodo(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

export function useToggleTodo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.toggleTodo(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

export function useUpdateTodo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateTodoRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateTodo(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}

export function useDeleteTodo() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteTodo(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
  });
}
