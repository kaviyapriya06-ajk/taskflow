import { cn } from "@/lib/utils";
import type { FilterStatus } from "@/types/todo";

const FILTERS: { label: string; value: FilterStatus }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

interface FilterTabsProps {
  current: FilterStatus;
  onChange: (value: FilterStatus) => void;
}

export function FilterTabs({ current, onChange }: FilterTabsProps) {
  return (
    <nav
      className="flex gap-0 border-b border-border"
      aria-label="Task filters"
    >
      {FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          data-ocid={`todo.filter.${f.value}`}
          onClick={() => onChange(f.value)}
          className={cn(
            "filter-tab",
            current === f.value && "filter-tab-active",
          )}
        >
          {f.label}
        </button>
      ))}
    </nav>
  );
}
