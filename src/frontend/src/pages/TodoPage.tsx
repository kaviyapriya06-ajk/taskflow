import { FilterTabs } from "@/components/FilterTabs";
import { TaskForm } from "@/components/TaskForm";
import { TaskList } from "@/components/TaskList";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateTodo,
  useDeleteTodo,
  useTodos,
  useToggleTodo,
  useUpdateTodo,
} from "@/hooks/useTodos";
import type { FilterStatus, Todo } from "@/types/todo";
import { CheckCircle2, Circle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function TodoPage() {
  const { data: todos = [], isLoading } = useTodos();
  const createTodo = useCreateTodo();
  const toggleTodo = useToggleTodo();
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  const [filter, setFilter] = useState<FilterStatus>("all");
  const [newTitle, setNewTitle] = useState("");
  const [editTodo, setEditTodo] = useState<Todo | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    try {
      await createTodo.mutateAsync({ title });
      setNewTitle("");
    } catch {
      toast.error("Failed to create task");
    }
  };

  const handleToggle = async (id: bigint) => {
    try {
      await toggleTodo.mutateAsync(id);
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteTodo.mutateAsync(id);
      toast.success("Task deleted");
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const openEdit = (todo: Todo) => {
    setEditTodo(todo);
    setEditTitle(todo.title);
    setEditDescription(todo.description ?? "");
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTodo) return;
    const title = editTitle.trim();
    if (!title) return;
    try {
      await updateTodo.mutateAsync({
        id: editTodo.id,
        title,
        description: editDescription.trim() || undefined,
      });
      setEditTodo(null);
      toast.success("Task updated");
    } catch {
      toast.error("Failed to update task");
    }
  };

  return (
    <>
      {/* Filter tabs + Add task bar */}
      <div className="flex flex-col gap-4 mb-5">
        <FilterTabs current={filter} onChange={setFilter} />
        <TaskForm
          value={newTitle}
          onChange={setNewTitle}
          onSubmit={handleAddTodo}
          isPending={createTodo.isPending}
        />
      </div>

      {/* Task list */}
      <TaskList
        todos={filtered}
        filter={filter}
        isLoading={isLoading}
        onToggle={handleToggle}
        onEdit={openEdit}
        onDelete={handleDelete}
      />

      {/* Task count footer */}
      {todos.length > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground px-1">
          {activeCount === 0 ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
              <span>All tasks complete — great work!</span>
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5" />
              <span>
                {activeCount} task{activeCount !== 1 ? "s" : ""} left to
                complete
              </span>
            </>
          )}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog
        open={!!editTodo}
        onOpenChange={(open) => {
          if (!open) setEditTodo(null);
        }}
      >
        <DialogContent data-ocid="todo.dialog" className="sm:max-w-md bg-card">
          <DialogHeader>
            <DialogTitle className="font-display font-semibold">
              Edit Task
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveEdit} className="space-y-4 pt-1">
            <div className="space-y-1.5">
              <Label htmlFor="edit-title" className="text-sm font-medium">
                Title
              </Label>
              <Input
                id="edit-title"
                data-ocid="todo.edit_title_input"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Task title"
                className="bg-background border-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-description" className="text-sm font-medium">
                Description{" "}
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Textarea
                id="edit-description"
                data-ocid="todo.edit_description_input"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Add more details…"
                rows={3}
                className="bg-background border-input resize-none"
              />
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                data-ocid="todo.cancel_button"
                onClick={() => setEditTodo(null)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                data-ocid="todo.save_button"
                disabled={!editTitle.trim() || updateTodo.isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
