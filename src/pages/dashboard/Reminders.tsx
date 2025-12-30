import { useState } from "react";
import { Bell, Plus, Clock, Calendar, Trash2, Edit2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

interface Reminder {
  id: number;
  title: string;
  time: string;
  date: string;
  type: "follow-up" | "deadline" | "meeting" | "custom";
  enabled: boolean;
  aiSuggested?: boolean;
  description?: string;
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
  const [newTime, setNewTime] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editTime, setEditTime] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const toggleReminder = (id: number) => {
    setReminders(reminders.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const deleteReminder = (id: number) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const editReminder = (reminder: Reminder) => {
    setEditingReminder(reminder);
    setEditTitle(reminder.title);
    setEditTime(reminder.time);
    setEditDate(reminder.date);
    setEditDescription(reminder.description || "");
  };

  const saveEdit = () => {
    if (!editTitle.trim() || !editingReminder) return;
    setReminders(reminders.map(r =>
      r.id === editingReminder.id ? {
        ...r,
        title: editTitle,
        time: editTime || r.time,
        date: editDate || r.date,
        description: editDescription
      } : r
    ));
    setEditingReminder(null);
    setEditTitle("");
    setEditTime("");
    setEditDate("");
    setEditDescription("");
  };

  const addReminder = () => {
    if (!editTitle.trim()) return;

    const reminder: Reminder = {
      id: Date.now(),
      title: editTitle,
      time: editTime || "12:00",
      date: editDate || new Date().toISOString().split('T')[0],
      type: "custom",
      enabled: true,
      description: editDescription,
    };

    setReminders([reminder, ...reminders]);
    setEditingReminder(null);
    setEditTitle("");
    setEditTime("");
    setEditDate("");
    setEditDescription("");
  };

  const activeReminders = reminders.filter(r => r.enabled);
  const aiSuggestedCount = reminders.filter(r => r.aiSuggested).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Reminders</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Smart reminders and follow-up notifications
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
            {activeReminders.length} active
          </Badge>
          <Badge variant="outline" className="bg-info/10 text-info border-info/30">
            {aiSuggestedCount} AI suggested
          </Badge>
          <Button
            onClick={() =>
              setEditingReminder({
                id: 0,
                title: "",
                time: "",
                date: "",
                type: "custom",
                enabled: true,
              })
            }
            variant="glow"
            size="sm"
            className="w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Reminder
          </Button>
        </div>
      </div>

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
                  : "bg-secondary/10 opacity-50"}
          `}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span
                      className={`font-medium ${reminder.enabled ? "text-foreground" : "text-muted-foreground"
                        }`}
                    >
                      {reminder.title}
                    </span>

                    <Badge variant="outline" className={typeStyles[reminder.type]}>
                      {reminder.type}
                    </Badge>

                    {reminder.aiSuggested && (
                      <Badge
                        variant="outline"
                        className="bg-primary/10 text-primary border-primary/30 text-xs"
                      >
                        AI Suggested
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {reminder.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {reminder.date}
                    </span>
                  </div>

                  {reminder.description && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {reminder.description}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 justify-between sm:justify-end">
                  <Switch
                    checked={reminder.enabled}
                    onCheckedChange={() => toggleReminder(reminder.id)}
                  />

                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => editReminder(reminder)}
                      className="text-muted-foreground hover:text-primary"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteReminder(reminder.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={!!editingReminder} onOpenChange={() => setEditingReminder(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingReminder?.id === 0 ? "Add Reminder" : "Edit Reminder"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Reminder title"
            />

            <div className="flex flex-col sm:flex-row gap-3">
              {/* Time */}
              <div className="relative flex-1">
                <Input
                  type="time"
                  value={editTime}
                  onChange={(e) => setEditTime(e.target.value)}
                  className="pr-10 [&::-webkit-calendar-picker-indicator]:hidden"
                />
                <Clock
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 cursor-pointer"
                  onClick={() =>
                    (document.querySelector(
                      'input[type="time"]'
                    ) as HTMLInputElement)?.showPicker?.()
                  }
                />
              </div>

              {/* Date */}
              <div className="relative flex-1">
                <Input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  className="pr-10 [&::-webkit-calendar-picker-indicator]:hidden"
                />
                <Calendar
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 cursor-pointer"
                  onClick={() =>
                    (document.querySelector(
                      'input[type="date"]'
                    ) as HTMLInputElement)?.showPicker?.()
                  }
                />
              </div>
            </div>

            <Textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Why is this reminder important?"
              className="min-h-[80px]"
            />

            <div className="flex flex-col-reverse sm:flex-row gap-2 justify-end">
              <Button variant="outline" onClick={() => setEditingReminder(null)}>
                Cancel
              </Button>
              <Button
                onClick={editingReminder?.id === 0 ? addReminder : saveEdit}
                disabled={!editTitle.trim()}
              >
                {editingReminder?.id === 0 ? "Add Reminder" : "Save Changes"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Reminders;
