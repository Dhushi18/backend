import { useState } from "react";
import { ChevronLeft, ChevronRight, Clock, Users, Video, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const currentDate = new Date();

interface CalendarEvent {
  id: number;
  title: string;
  time: string;
  duration: string;
  type: "meeting" | "task" | "reminder";
  attendees?: number;
  conflict?: boolean;
  aiSuggested?: boolean;
  completed?: boolean;
}

const initialEvents: CalendarEvent[] = [
  { id: 1, title: "Team standup", time: "09:00", duration: "30m", type: "meeting", attendees: 5 },
  { id: 2, title: "Client presentation", time: "11:00", duration: "1h", type: "meeting", attendees: 3, conflict: true },
  { id: 3, title: "Lunch break", time: "12:00", duration: "1h", type: "reminder", aiSuggested: true },
  { id: 4, title: "Project review", time: "14:00", duration: "45m", type: "meeting", attendees: 4 },
  { id: 5, title: "Deep work session", time: "15:30", duration: "2h", type: "task", aiSuggested: true },
];

const getEventsForDate = (date: Date) => {
  const dateStr = date.toDateString();
  const eventsByDate: { [key: string]: CalendarEvent[] } = {
    [currentDate.toDateString()]: initialEvents,
    [new Date(currentDate.getTime() + 86400000).toDateString()]: [
      { id: 6, title: "Project planning", time: "10:00", duration: "2h", type: "meeting", attendees: 6 },
      { id: 7, title: "Code review", time: "15:00", duration: "1h", type: "task" },
    ],
    [new Date(currentDate.getTime() - 86400000).toDateString()]: [
      { id: 8, title: "Team retrospective", time: "14:00", duration: "1h", type: "meeting", attendees: 8 },
    ],
  };
  return eventsByDate[dateStr] || [];
};

const getEventsForWeek = (date: Date) => {
  const events = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(date.getTime() + i * 86400000);
    events.push(...getEventsForDate(day));
  }
  return events;
};

const CalendarScheduling = () => {
  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [viewMode, setViewMode] = useState<"day" | "week">("day");
  const [completedEvents, setCompletedEvents] = useState<number[]>([]);

  const displayEvents = viewMode === "day" ? getEventsForDate(selectedDate) : getEventsForWeek(selectedDate);

  const handleEventClick = (eventId: number) => {
    const event = displayEvents.find(e => e.id === eventId);
    if (event?.type === "meeting") {
      window.open('https://meet.google.com', '_blank');
    }
  };

  const handleEventComplete = (eventId: number) => {
    setCompletedEvents(prev =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];

    // Add padding for the first week
    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const days = getDaysInMonth(selectedDate);

  const navigateMonth = (direction: number) => {
    setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + direction, 1));
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    return date.toDateString() === currentDate.toDateString();
  };

  const isSelected = (date: Date | null) => {
    if (!date) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  return (
    <div className="space-y-6 animate-fade-in">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Calendar & Scheduling</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Smart scheduling with conflict detection
          </p>
        </div>

        <div className="flex w-full sm:w-auto gap-2">
          <Button
            className="flex-1 sm:flex-none"
            variant={viewMode === "day" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("day")}
          >
            Day
          </Button>
          <Button
            className="flex-1 sm:flex-none"
            variant={viewMode === "week" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("week")}
          >
            Week
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* MINI CALENDAR */}
        <Card className="glass-card lg:col-span-1">
          <CardHeader className="pb-3 sm:pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base sm:text-lg">
                {selectedDate.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </CardTitle>

              <div className="flex gap-1">
                <Button variant="ghost" size="icon" onClick={() => navigateMonth(-1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => navigateMonth(1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-3 sm:p-4">
            <div className="grid grid-cols-7 gap-1 mb-2">
              {daysOfWeek.map((day) => (
                <div
                  key={day}
                  className="text-center text-[10px] sm:text-xs text-muted-foreground font-medium py-1 sm:py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((day, index) => (
                <button
                  key={index}
                  disabled={!day}
                  onClick={() => day && setSelectedDate(day)}
                  className={`
                aspect-square flex items-center justify-center text-xs sm:text-sm rounded-lg transition-all
                ${!day ? "invisible" : ""}
                ${isToday(day) ? "bg-primary text-primary-foreground font-bold" : ""}
                ${isSelected(day) && !isToday(day) ? "bg-primary/20 text-primary" : ""}
                ${day && !isToday(day) && !isSelected(day)
                      ? "hover:bg-secondary text-foreground"
                      : ""}
              `}
                >
                  {day?.getDate()}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* DAY VIEW */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="text-base sm:text-lg flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {displayEvents.map((event) => (
              <div
                key={event.id}
                className={`
              p-3 sm:p-4 rounded-lg border transition-all
              ${event.conflict
                    ? "bg-destructive/10 border-destructive/30"
                    : "bg-secondary/30 border-transparent hover:border-primary/30"}
              ${completedEvents.includes(event.id) ? "opacity-60" : ""}
            `}
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">

                  {/* EVENT INFO */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`font-medium text-sm truncate ${completedEvents.includes(event.id)
                          ? "line-through text-muted-foreground"
                          : "text-foreground"
                          }`}
                      >
                        {event.title}
                      </span>

                      {event.conflict && (
                        <Badge
                          variant="outline"
                          className="bg-destructive/20 text-destructive border-destructive/30 text-xs"
                        >
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Conflict
                        </Badge>
                      )}

                      {event.aiSuggested && (
                        <Badge
                          variant="outline"
                          className="bg-primary/10 text-primary border-primary/30 text-xs"
                        >
                          AI Suggested
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {event.time} • {event.duration}
                      </span>

                      {event.attendees && (
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {event.attendees} attendees
                        </span>
                      )}
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                    {event.type === "meeting" &&
                      !completedEvents.includes(event.id) && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full sm:w-auto"
                          onClick={() => handleEventClick(event.id)}
                        >
                          <Video className="h-4 w-4 mr-2" />
                          Join
                        </Button>
                      )}

                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full sm:w-auto"
                      onClick={() => handleEventComplete(event.id)}
                    >
                      {completedEvents.includes(event.id)
                        ? "Undo"
                        : "Complete"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {displayEvents.length === 0 && (
              <div className="text-center py-8 text-sm text-muted-foreground">
                No events scheduled for this{" "}
                {viewMode === "day" ? "day" : "week"}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CalendarScheduling;
