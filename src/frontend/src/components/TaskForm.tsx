import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface TaskFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isPending: boolean;
}

export function TaskForm({
  value,
  onChange,
  onSubmit,
  isPending,
}: TaskFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <Input
        data-ocid="todo.input"
        placeholder="Add a new task…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 bg-card border-input"
      />
      <Button
        data-ocid="todo.add_button"
        type="submit"
        disabled={!value.trim() || isPending}
        className="bg-primary text-primary-foreground hover:bg-primary/90 shrink-0"
      >
        <Plus className="w-4 h-4 mr-1.5" />
        Add task
      </Button>
    </form>
  );
}
