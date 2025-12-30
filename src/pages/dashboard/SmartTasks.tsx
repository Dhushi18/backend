import { useState } from "react";
import { Plus, CheckCircle2, Circle, Flag, Calendar, MoreHorizontal, Trash2, Edit2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  dueDate: string;
  aiRecommended?: boolean;
}

const initialTasks: Task[] = [
  { id: 1, title: "Review Q4 marketing strategy", completed: false, priority: "high", dueDate: "Today" },
  { id: 2, title: "Team sync meeting preparation", completed: false, priority: "medium", dueDate: "Today", aiRecommended: true },
  { id: 3, title: "Update project documentation", completed: true, priority: "low", dueDate: "Yesterday" },
  { id: 4, title: "Client proposal review", completed: false, priority: "high", dueDate: "Tomorrow", aiRecommended: true },
  { id: 5, title: "Weekly report compilation", completed: false, priority: "medium", dueDate: "Dec 26" },
  { id: 6, title: "Design system audit", completed: true, priority: "low", dueDate: "Dec 22" },
];

const priorityColors = {
  high: "bg-destructive/20 text-destructive border-destructive/30",
  medium: "bg-warning/20 text-warning border-warning/30",
  low: "bg-success/20 text-success border-success/30",
};

const SmartTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const editTask = (task: Task) => {
    setEditingTask(task);
    setEditTitle(task.title);
  };

  const saveEdit = () => {
    if (!editTitle.trim() || !editingTask) return;
    setTasks(tasks.map(task =>
      task.id === editingTask.id ? { ...task, title: editTitle } : task
    ));
    setEditingTask(null);
    setEditTitle("");
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle,
      completed: false,
      priority: "medium",
      dueDate: "Today",
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="space-y-6 animate-fade-in">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Smart Tasks
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            AI-powered task management with smart deadlines
          </p>
        </div>

        <Badge
          variant="outline"
          className="bg-primary/10 text-primary border-primary/30 self-start sm:self-auto"
        >
          {activeTasks.length} active tasks
        </Badge>
      </div>

      {/* ADD TASK */}
      <Card className="glass-card">
        <CardContent className="p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              placeholder="Add a new task..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTask()}
              className="w-full"
            />

            <Button
              onClick={addTask}
              variant="glow"
              className="w-full sm:w-auto"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Task
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* ACTIVE TASKS */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Active Tasks</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {activeTasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-all duration-200 group"
            >
              {/* TOGGLE */}
              <button
                onClick={() => toggleTask(task.id)}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Circle className="h-5 w-5" />
              </button>

              {/* CONTENT */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-foreground truncate max-w-[70vw] sm:max-w-none">
                    {task.title}
                  </span>

                  {task.aiRecommended && (
                    <Badge
                      variant="outline"
                      className="bg-primary/10 text-primary border-primary/30 text-xs"
                    >
                      AI Recommended
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {task.dueDate}
                  </span>
                </div>
              </div>

              {/* PRIORITY + MENU */}
              <div className="flex items-center justify-between sm:justify-end gap-2">
                <Badge
                  variant="outline"
                  className={priorityColors[task.priority]}
                >
                  <Flag className="h-3 w-3 mr-1" />
                  {task.priority}
                </Badge>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => editTask(task)}>
                      <Edit2 className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>

                    <DropdownMenuItem
                      onClick={() => deleteTask(task.id)}
                      className="text-destructive"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* COMPLETED TASKS */}
      {completedTasks.length > 0 && (
        <Card className="glass-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-muted-foreground">
              Completed Tasks
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {completedTasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-lg bg-secondary/20 opacity-60 hover:opacity-80 transition-all duration-200 group"
              >
                <button
                  onClick={() => toggleTask(task.id)}
                  className="text-success"
                >
                  <CheckCircle2 className="h-5 w-5" />
                </button>

                <div className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-muted-foreground line-through truncate max-w-[70vw] sm:max-w-none">
                    {task.title}
                  </span>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteTask(task.id)}
                  className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* EDIT DIALOG */}
      <Dialog open={!!editingTask} onOpenChange={() => setEditingTask(null)}>
        <DialogContent className="w-[95%] sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && saveEdit()}
              placeholder="Task title"
            />

            <div className="flex flex-col sm:flex-row gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setEditingTask(null)}
                className="w-full sm:w-auto"
              >
                Cancel
              </Button>

              <Button
                onClick={saveEdit}
                className="w-full sm:w-auto"
              >
                Save
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SmartTasks;
