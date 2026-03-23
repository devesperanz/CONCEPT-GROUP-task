"use client";
import { useState, useEffect, useMemo } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Search } from "lucide-react";

interface TaskItem {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const filters = ["all", "pending", "completed"] as const;

export default function Home() {
  const [tasks, setTasks] = useState([] as TaskItem[]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("all");

  useEffect(() => {
    const fetchAllTasks = async () => {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos",
        );
        const allTasks = await response.json();
        setTasks(allTasks);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tasks:", err);
        setLoading(false);
        setError(true);
      }
    };
    fetchAllTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task: TaskItem) => {
      const isMatch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter =
        activeFilter === "completed"
          ? task.completed
          : activeFilter === "pending"
            ? !task.completed
            : true;
      return isMatch && matchFilter;
    });
  }, [tasks, searchTerm, activeFilter]);

  const toggleTaskStatus = (taskId: number) => {
    setTasks((prevTasks: TaskItem[]) =>
      prevTasks.map((task: TaskItem) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="min-h-screen bg-surface-page">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-content-primary tracking-tight">
            My Tasks
          </h1>
          <p className="text-content-secondary mt-1 text-sm">
            Stay on top of what matters
          </p>
        </div>

        {/* Stats */}
        {!loading && !error && tasks.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-surface rounded-xl border border-surface-subtle p-4">
              <p className="text-2xl font-bold text-content-primary">
                {tasks.length}
              </p>
              <p className="text-xs text-content-muted mt-0.5">Total</p>
            </div>
            <div className="bg-brand-light rounded-xl border border-brand-subtle p-4">
              <p className="text-2xl font-bold text-brand">{completedCount}</p>
              <p className="text-xs text-brand mt-0.5">Completed</p>
            </div>
            <div className="bg-surface rounded-xl border border-surface-subtle p-4">
              <p className="text-2xl font-bold text-content-secondary">
                {pendingCount}
              </p>
              <p className="text-xs text-content-muted mt-0.5">Pending</p>
            </div>
          </div>
        )}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-content-muted w-4 h-4 pointer-events-none" />
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tasks..."
              className="pl-9 bg-surface border-surface-subtle"
            />
          </div>
          <Select
            value={activeFilter}
            onValueChange={(value) =>
              setActiveFilter((value ?? "all") as (typeof filters)[number])
            }
          >
            <SelectTrigger className="w-32 bg-surface border-surface-subtle capitalize">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {filters.map((f) => (
                <SelectItem key={f} value={f} className="capitalize">
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Task list */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-14 bg-surface-subtle rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-status-error font-medium">
              Failed to load tasks
            </p>
            <p className="text-content-muted text-sm mt-1">
              Check your connection and try again.
            </p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-content-secondary font-medium">No tasks found</p>
            <p className="text-content-muted text-sm mt-1">
              Try adjusting your search or filter.
            </p>
          </div>
        ) : (
          <div className="bg-surface rounded-2xl border border-surface-subtle overflow-hidden">
            <ul className="divide-y divide-surface-subtle">
              {filteredTasks.map((task: TaskItem) => (
                <li
                  key={task.id}
                  className={`flex items-center gap-3 px-5 py-4 transition-colors hover:bg-surface-page group ${task.completed ? "opacity-60" : ""}`}
                >
                  <Checkbox
                    checked={task.completed}
                    onCheckedChange={() => toggleTaskStatus(task.id)}
                    id={`task-${task.id}`}
                    className="data-[state=checked]:bg-brand data-[state=checked]:border-brand"
                  />
                  <label
                    htmlFor={`task-${task.id}`}
                    className={`flex-1 text-sm cursor-pointer leading-snug ${
                      task.completed
                        ? "line-through text-content-muted"
                        : "text-content-primary"
                    }`}
                  >
                    {task.title}
                  </label>
                  {task.completed && (
                    <span className="text-xs text-brand bg-brand-light px-2 py-0.5 rounded-full font-medium shrink-0">
                      Done
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer count */}
        {!loading && !error && filteredTasks.length > 0 && (
          <p className="text-center text-xs text-content-muted mt-4">
            Showing {filteredTasks.length} of {tasks.length} tasks
          </p>
        )}
      </div>
    </div>
  );
}
