import { useState, useEffect } from "react";
import { Zap, Plus, Play, Pause, Settings, ArrowRight, Clock, CheckCircle2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Automation {
  id: number;
  name: string;
  description: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runsToday: number;
  lastRun?: string;
  nextRun?: Date;
  interval?: number;
}

const automations: Automation[] = [
  {
    id: 1,
    name: "Morning Briefing",
    description: "Get a summary of your day every morning",
    trigger: "Every day at 8:00 AM",
    action: "Generate AI briefing email",
    enabled: true,
    runsToday: 1,
    lastRun: "8:00 AM",
    interval: 86400000, // 24 hours
  },
  {
    id: 2,
    name: "Email Triage",
    description: "Auto-categorize incoming emails by priority",
    trigger: "Every 5 minutes",
    action: "Analyze and tag with priority",
    enabled: true,
    runsToday: 24,
    lastRun: "2 mins ago",
    interval: 300000, // 5 minutes
  },
  {
    id: 3,
    name: "Meeting Follow-up",
    description: "Send follow-up reminders after meetings",
    trigger: "Every 30 minutes",
    action: "Create follow-up task",
    enabled: true,
    runsToday: 3,
    lastRun: "1 hour ago",
    interval: 1800000, // 30 minutes
  },
  {
    id: 4,
    name: "Weekly Report",
    description: "Compile weekly productivity report",
    trigger: "Every Friday at 5:00 PM",
    action: "Generate and send report",
    enabled: false,
    runsToday: 0,
    interval: 604800000, // 7 days
  },
  {
    id: 5,
    name: "Task Deadline Alert",
    description: "Check for upcoming deadlines",
    trigger: "Every hour",
    action: "Log deadline check",
    enabled: true,
    runsToday: 5,
    lastRun: "30 mins ago",
    interval: 3600000, // 1 hour
  },
];

const WorkflowAutomation = () => {
  const [automationList, setAutomationList] = useState(automations);
  const [logs, setLogs] = useState<string[]>([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedAutomation, setSelectedAutomation] = useState<Automation | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const executeAutomation = (automation: Automation) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString();

    setAutomationList(prev => prev.map(a =>
      a.id === automation.id
        ? {
          ...a,
          runsToday: a.runsToday + 1,
          lastRun: timeStr,
          nextRun: new Date(now.getTime() + (a.interval || 300000))
        }
        : a
    ));

    setLogs(prev => [`${timeStr}: Executed "${automation.name}" - ${automation.action}`, ...prev.slice(0, 9)]);
  };

  const toggleAutomation = (id: number) => {
    setAutomationList(automationList.map(a =>
      a.id === id ? { ...a, enabled: !a.enabled } : a
    ));
  };

  const createAutomation = () => {
    setCreateOpen(true);
  };

  const saveNewAutomation = (newAutomation: Omit<Automation, 'id' | 'runsToday' | 'lastRun'>) => {
    const automation = {
      ...newAutomation,
      id: Date.now(),
      runsToday: 0,
    };
    setAutomationList([automation, ...automationList]);
    setCreateOpen(false);
  };

  useEffect(() => {
    const intervals: NodeJS.Timeout[] = [];

    automationList.forEach(automation => {
      if (automation.enabled && automation.interval) {
        const intervalId = setInterval(() => {
          executeAutomation(automation);
        }, automation.interval);
        intervals.push(intervalId);
      }
    });

    return () => {
      intervals.forEach(clearInterval);
    };
  }, [automationList]);

  const openSettings = (id: number) => {
    const automation = automationList.find(a => a.id === id);
    if (automation) {
      setSelectedAutomation(automation);
      setSettingsOpen(true);
    }
  };

  const saveSettings = (updatedAutomation: Automation) => {
    setAutomationList(prev => prev.map(a =>
      a.id === updatedAutomation.id ? updatedAutomation : a
    ));
    setSettingsOpen(false);
  };

  const activeCount = automationList.filter(a => a.enabled).length;
  const totalRuns = automationList.reduce((sum, a) => sum + a.runsToday, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Workflow Automation</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Rule-based automation for productivity routines
          </p>
        </div>
        <Button variant="glow" onClick={createAutomation} className="w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Create Automation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: "Active Automations", value: activeCount, icon: Zap },
          { label: "Runs Today", value: totalRuns, icon: Play },
          { label: "Time Saved", value: "2.5h", icon: Clock },
          { label: "Success Rate", value: "98%", icon: CheckCircle2 },
        ].map((stat) => (
          <Card key={stat.label} className="glass-card">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Log */}
      {logs.length > 0 && (
        <Card className="glass-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <Play className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-40 sm:max-h-32 overflow-y-auto">
              {logs.map((log, index) => (
                <div key={index} className="text-sm text-muted-foreground p-2 bg-secondary/20 rounded break-words">
                  {log}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Automations List */}
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            Your Automations
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {automationList.map((automation) => (
            <div
              key={automation.id}
              className={`
            p-4 sm:p-5 rounded-xl transition-all duration-200 border
            flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4
            ${automation.enabled
                  ? "bg-secondary/30 border-border hover:border-primary/30"
                  : "bg-secondary/10 border-border/50 opacity-60"}
          `}
            >
              {/* Left Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                  <div className={`p-2 rounded-lg ${automation.enabled ? "bg-primary/20" : "bg-muted"}`}>
                    <Zap className={`h-4 w-4 ${automation.enabled ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{automation.name}</h3>
                    <p className="text-sm text-muted-foreground">{automation.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground mt-3">
                  <Badge variant="outline" className="bg-secondary/50">
                    {automation.trigger}
                  </Badge>
                  <ArrowRight className="h-3 w-3" />
                  <Badge variant="outline" className="bg-secondary/50">
                    {automation.action}
                  </Badge>
                </div>

                {automation.enabled && (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-3 text-xs text-muted-foreground">
                    <span>{automation.runsToday} runs today</span>
                    {automation.lastRun && <span>Last run: {automation.lastRun}</span>}
                  </div>
                )}
              </div>

              {/* Right Actions */}
              <div className="flex flex-row sm:flex-col sm:items-end gap-2 sm:gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => executeAutomation(automation)}
                  disabled={!automation.enabled}
                  className="w-full sm:w-auto"
                >
                  <Play className="h-3 w-3 mr-1" />
                  Run
                </Button>

                <Switch
                  checked={automation.enabled}
                  onCheckedChange={() => toggleAutomation(automation.id)}
                />

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => openSettings(automation.id)}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-md w-full">
          <DialogHeader>
            <DialogTitle>Automation Settings</DialogTitle>
          </DialogHeader>
          {selectedAutomation && (
            <AutomationSettings
              automation={selectedAutomation}
              onSave={saveSettings}
              onCancel={() => setSettingsOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-md w-full">
          <DialogHeader>
            <DialogTitle>Create New Automation</DialogTitle>
          </DialogHeader>
          <CreateAutomationForm onSave={saveNewAutomation} onCancel={() => setCreateOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>

  );
};

interface CreateAutomationFormProps {
  onSave: (automation: Omit<Automation, 'id' | 'runsToday' | 'lastRun'>) => void;
  onCancel: () => void;
}

const CreateAutomationForm = ({ onSave, onCancel }: CreateAutomationFormProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [action, setAction] = useState("");
  const [interval, setInterval] = useState(600000);

  const intervalOptions = [
    { label: "Every 5 minutes", value: 300000 },
    { label: "Every 10 minutes", value: 600000 },
    { label: "Every 30 minutes", value: 1800000 },
    { label: "Every hour", value: 3600000 },
    { label: "Every day", value: 86400000 },
  ];

  const handleSave = () => {
    if (!name || !description || !action) return;

    const option = intervalOptions.find(opt => opt.value === interval);
    onSave({
      name,
      description,
      trigger: option?.label || "Every 10 minutes",
      action,
      enabled: true,
      interval,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="new-name">Name</Label>
        <Input
          id="new-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter automation name"
          className="w-full"
        />
      </div>

      <div>
        <Label htmlFor="new-description">Description</Label>
        <Input
          id="new-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this automation does"
          className="w-full"
        />
      </div>

      <div>
        <Label htmlFor="new-trigger">Trigger</Label>
        <Select
          value={interval.toString()}
          onValueChange={(value) => setInterval(parseInt(value))}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {intervalOptions.map((option) => (
              <SelectItem key={option.value} value={option.value.toString()}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="new-action">Action</Label>
        <Input
          id="new-action"
          value={action}
          onChange={(e) => setAction(e.target.value)}
          placeholder="What action should be performed"
          className="w-full"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 pt-4">
        <Button
          onClick={handleSave}
          className="w-full sm:flex-1"
          disabled={!name || !description || !action}
        >
          Create
        </Button>
        <Button
          variant="outline"
          onClick={onCancel}
          className="w-full sm:flex-1"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

interface AutomationSettingsProps {
  automation: Automation;
  onSave: (automation: Automation) => void;
  onCancel: () => void;
}

const AutomationSettings = ({ automation, onSave, onCancel }: AutomationSettingsProps) => {
  const [name, setName] = useState(automation.name);
  const [description, setDescription] = useState(automation.description);
  const [trigger, setTrigger] = useState(automation.trigger);
  const [action, setAction] = useState(automation.action);
  const [interval, setInterval] = useState(automation.interval || 300000);

  const intervalOptions = [
    { label: "Every 5 minutes", value: 300000 },
    { label: "Every 10 minutes", value: 600000 },
    { label: "Every 30 minutes", value: 1800000 },
    { label: "Every hour", value: 3600000 },
    { label: "Every day", value: 86400000 },
  ];

  const handleSave = () => {
    onSave({
      ...automation,
      name,
      description,
      trigger,
      action,
      interval,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full"
        />
      </div>

      <div>
        <Label htmlFor="trigger">Trigger</Label>
        <Select
          value={interval.toString()}
          onValueChange={(value) => {
            const selectedInterval = parseInt(value);
            setInterval(selectedInterval);
            const option = intervalOptions.find(opt => opt.value === selectedInterval);
            if (option) setTrigger(option.label);
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {intervalOptions.map((option) => (
              <SelectItem key={option.value} value={option.value.toString()}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="action">Action</Label>
        <Input
          id="action"
          value={action}
          onChange={(e) => setAction(e.target.value)}
          className="w-full"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-2 pt-4">
        <Button onClick={handleSave} className="w-full sm:flex-1">
          Save
        </Button>
        <Button variant="outline" onClick={onCancel} className="w-full sm:flex-1">
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default WorkflowAutomation;
