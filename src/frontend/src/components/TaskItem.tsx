import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import type { Todo } from "@/types/todo";
import { Pencil, Trash2 } from "lucide-react";

interface TaskItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: bigint) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: bigint) => void;
}

export function TaskItem({
  todo,
  index,
  onToggle,
  onEdit,
  onDelete,
}: TaskItemProps) {
  return (
    <li data-ocid={`todo.item.${index}`} className="task-item group">
      <Checkbox
        data-ocid={`todo.checkbox.${index}`}
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="task-checkbox data-[state=checked]:bg-primary data-[state=checked]:border-primary"
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
      />
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "task-text text-sm font-medium",
            todo.completed && "task-completed",
          )}
        >
          {todo.title}
        </p>
        {todo.description && (
          <p
            className={cn(
              "text-xs text-muted-foreground mt-0.5 truncate",
              todo.completed && "line-through",
            )}
          >
            {todo.description}
          </p>
        )}
      </div>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
        <button
          type="button"
          data-ocid={`todo.edit_button.${index}`}
          onClick={() => onEdit(todo)}
          className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-smooth"
          aria-label={`Edit "${todo.title}"`}
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          data-ocid={`todo.delete_button.${index}`}
          onClick={() => onDelete(todo.id)}
          className="btn-danger p-1.5 rounded"
          aria-label={`Delete "${todo.title}"`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </li>
  );
}
