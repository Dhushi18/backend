import { CheckCircle2, Clock, TrendingUp, Zap, ArrowUpRight, Calendar, Mail, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";

const stats = [
  {
    title: "Tasks Completed",
    value: "24",
    change: "+12%",
    icon: CheckCircle2,
    description: "from last week",
  },
  {
    title: "Productivity Score",
    value: "87%",
    change: "+5%",
    icon: TrendingUp,
    description: "above average",
  },
  {
    title: "Time Saved",
    value: "12h",
    change: "+3h",
    icon: Clock,
    description: "this week",
  },
  {
    title: "AI Suggestions",
    value: "18",
    change: "+8",
    icon: Zap,
    description: "implemented",
  },
];

const upcomingTasks = [
  { id: 1, title: "Review Q4 marketing strategy", priority: "high", dueTime: "2:00 PM", completed: false },
  { id: 2, title: "Team sync meeting", priority: "medium", dueTime: "3:30 PM", completed: false },
  { id: 3, title: "Update project documentation", priority: "low", dueTime: "5:00 PM", completed: false },
];

const aiSuggestions = [
  { id: 1, text: "Schedule follow-up with client after tomorrow's meeting", type: "calendar" },
  { id: 2, text: "3 emails require urgent response", type: "email" },
  { id: 3, text: "Set reminder for project deadline in 2 days", type: "reminder" },
];

const Overview = () => {
  const [tasks, setTasks] = useState(upcomingTasks);
  const [suggestions, setSuggestions] = useState(aiSuggestions);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const getUserName = () => {
    return "User";
  };

  const handleTaskToggle = (taskId: number) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleSuggestionClick = (suggestion: any) => {
    if (suggestion.type === "calendar") {
      window.location.href = '/dashboard/calendar';
    } else if (suggestion.type === "email") {
      window.location.href = '/dashboard/email';
    } else if (suggestion.type === "reminder") {
      window.location.href = '/dashboard/reminders';
    }
  };

  const handleViewAllTasks = () => {
    window.location.href = '/dashboard/tasks';
  };
  return (
    <div className="space-y-6 animate-fade-in">

      {/* WELCOME SECTION */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">{getGreeting()}, {getUserName()}! 👋</h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Here's your productivity overview for today.
        </p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card
            key={stat.title}
            className="glass-card-hover"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-start justify-between">
                <div className="p-2 rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>

                <span className="flex items-center text-xs sm:text-sm font-medium text-success">
                  {stat.change}
                  <ArrowUpRight className="h-3 w-3 ml-0.5" />
                </span>
              </div>

              <div className="mt-3 sm:mt-4">
                <p className="text-2xl sm:text-3xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  {stat.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* TASKS + AI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* TODAY'S TASKS */}
        <Card className="glass-card">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Today's Tasks
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 sm:space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-start sm:items-center gap-3 sm:gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer ${task.completed ? "opacity-60" : ""
                  }`}
                onClick={() => handleTaskToggle(task.id)}
              >
                <div
                  className={`w-2 h-2 mt-1 sm:mt-0 rounded-full ${task.completed
                      ? "bg-success"
                      : task.priority === "high"
                        ? "bg-destructive"
                        : task.priority === "medium"
                          ? "bg-warning"
                          : "bg-success"
                    }`}
                />

                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium truncate ${task.completed
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                      }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Due at {task.dueTime}
                  </p>
                </div>
              </div>
            ))}

            <button
              className="w-full text-sm text-primary hover:text-primary/80 transition-colors py-2"
              onClick={handleViewAllTasks}
            >
              View all tasks →
            </button>
          </CardContent>
        </Card>

        {/* AI SUGGESTIONS */}
        <Card className="glass-card">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
              <Zap className="h-5 w-5 text-primary" />
              AI Suggestions
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 sm:space-y-4">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="flex items-start gap-3 sm:gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  {suggestion.type === "calendar" && (
                    <Calendar className="h-4 w-4 text-primary" />
                  )}
                  {suggestion.type === "email" && (
                    <Mail className="h-4 w-4 text-primary" />
                  )}
                  {suggestion.type === "reminder" && (
                    <Bell className="h-4 w-4 text-primary" />
                  )}
                </div>

                <p className="text-sm text-foreground">
                  {suggestion.text}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* WEEKLY PROGRESS */}
      <Card className="glass-card">
        <CardHeader className="pb-3 sm:pb-4">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
            <TrendingUp className="h-5 w-5 text-primary" />
            Weekly Progress
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Tasks Completed
                </span>
                <span className="font-medium text-foreground">
                  24/30
                </span>
              </div>
              <Progress value={80} className="h-2" />
            </div>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Meetings Attended
                </span>
                <span className="font-medium text-foreground">
                  8/10
                </span>
              </div>
              <Progress value={80} className="h-2" />
            </div>

            <div className="space-y-2 sm:space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  Emails Processed
                </span>
                <span className="font-medium text-foreground">
                  156/180
                </span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default Overview;
