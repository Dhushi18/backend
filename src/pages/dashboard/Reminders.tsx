import { useState } from "react";
import { Bell, Plus, Clock, Calendar, Trash2, ToggleLeft, ToggleRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface Reminder {
  id: number;
  title: string;
  time: string;
  date: string;
  type: "follow-up" | "deadline" | "meeting" | "custom";
  enabled: boolean;
  aiSuggested?: boolean;
}

const initialReminders: Reminder[] = [
  { id: 1, title: "Follow up with Sarah on budget approval", time: "2:00 PM", date: "Today", type: "follow-up", enabled: true, aiSuggested: true },
  { id: 2, title: "Project deadline approaching", time: "9:00 AM", date: "Tomorrow", type: "deadline", enabled: true },
  { id: 3, title: "Prepare for client meeting", time: "10:00 AM", date: "Dec 26", type: "meeting", enabled: true, aiSuggested: true },
  { id: 4, title: "Review weekly report", time: "4:00 PM", date: "Today", type: "custom", enabled: false },
  { id: 5, title: "Team sync follow-up", time: "11:00 AM", date: "Dec 27", type: "follow-up", enabled: true },
];

const typeStyles = {
  "follow-up": "bg-info/20 text-info border-info/30",
  deadline: "bg-destructive/20 text-destructive border-destructive/30",
  meeting: "bg-warning/20 text-warning border-warning/30",
  custom: "bg-muted text-muted-foreground border-muted",
};

const Reminders = () => {
  const [reminders, setReminders] = useState(initialReminders);
  const [newReminder, setNewReminder] = useState("");
  const { toast } = useToast();

  const toggleReminder = (id: number) => {
    setReminders(reminders.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
    toast({
      title: "Reminder updated",
      description: "Notification settings have been changed.",
    });
  };

  const deleteReminder = (id: number) => {
    setReminders(reminders.filter(r => r.id !== id));
    toast({
      title: "Reminder deleted",
      description: "Reminder has been removed.",
    });
  };

  const addReminder = () => {
    if (!newReminder.trim()) return;
    
    const reminder: Reminder = {
      id: Date.now(),
      title: newReminder,
      time: "12:00 PM",
      date: "Today",
      type: "custom",
      enabled: true,
    };
    
    setReminders([reminder, ...reminders]);
    setNewReminder("");
    toast({
      title: "Reminder created",
      description: "New reminder has been added.",
    });
  };

  const activeReminders = reminders.filter(r => r.enabled);
  const aiSuggestedCount = reminders.filter(r => r.aiSuggested).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Reminders</h2>
          <p className="text-muted-foreground">Smart reminders and follow-up notifications</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
            {activeReminders.length} active
          </Badge>
          <Badge variant="outline" className="bg-info/10 text-info border-info/30">
            {aiSuggestedCount} AI suggested
          </Badge>
        </div>
      </div>

      {/* Add Reminder */}
      <Card className="glass-card">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Input
              placeholder="Add a new reminder..."
              value={newReminder}
              onChange={(e) => setNewReminder(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addReminder()}
              className="flex-1"
            />
            <Button onClick={addReminder} variant="glow">
              <Plus className="h-4 w-4 mr-2" />
              Add Reminder
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Reminders List */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            All Reminders
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`
                p-4 rounded-lg transition-all duration-200 group
                ${reminder.enabled 
                  ? "bg-secondary/30 hover:bg-secondary/50" 
                  : "bg-secondary/10 opacity-50"
                }
              `}
            >
              <div className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`font-medium ${reminder.enabled ? "text-foreground" : "text-muted-foreground"}`}>
                      {reminder.title}
                    </span>
                    <Badge variant="outline" className={typeStyles[reminder.type]}>
                      {reminder.type}
                    </Badge>
                    {reminder.aiSuggested && (
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 text-xs">
                        AI Suggested
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {reminder.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {reminder.date}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Switch
                    checked={reminder.enabled}
                    onCheckedChange={() => toggleReminder(reminder.id)}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteReminder(reminder.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Reminders;
