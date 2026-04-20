import { TaskItem } from "@/components/TaskItem";
import { Skeleton } from "@/components/ui/skeleton";
import type { FilterStatus, Todo } from "@/types/todo";
import { ClipboardList } from "lucide-react";

interface TaskListProps {
  todos: Todo[];
  filter: FilterStatus;
  isLoading: boolean;
  onToggle: (id: bigint) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: bigint) => void;
}

const EMPTY_MESSAGES: Record<FilterStatus, { title: string; hint: string }> = {
  all: {
    title: "No tasks yet",
    hint: "Add your first task above to get started.",
  },
  active: { title: "No active tasks", hint: "All done! Great work." },
  completed: {
    title: "No completed tasks",
    hint: "Complete a task to see it here.",
  },
};

export function TaskList({
  todos,
  filter,
  isLoading,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      {isLoading ? (
        <div data-ocid="todo.loading_state" className="divide-y divide-border">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3.5">
              <Skeleton className="h-5 w-5 rounded-sm" />
              <Skeleton className="h-4 flex-1 rounded" />
              <Skeleton className="h-7 w-7 rounded" />
            </div>
          ))}
        </div>
      ) : todos.length === 0 ? (
        <div data-ocid="todo.empty_state" className="empty-state">
          <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
            <ClipboardList className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="font-display font-semibold text-foreground text-sm mb-1">
            {EMPTY_MESSAGES[filter].title}
          </p>
          <p className="text-xs text-muted-foreground max-w-xs">
            {EMPTY_MESSAGES[filter].hint}
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {todos.map((todo, idx) => (
            <TaskItem
              key={String(todo.id)}
              todo={todo}
              index={idx + 1}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
