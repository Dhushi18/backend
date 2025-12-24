import { useState } from "react";
import { Zap, Plus, Play, Pause, Settings, ArrowRight, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface Automation {
  id: number;
  name: string;
  description: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runsToday: number;
  lastRun?: string;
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
  },
  {
    id: 2,
    name: "Email Triage",
    description: "Auto-categorize incoming emails by priority",
    trigger: "On new email received",
    action: "Analyze and tag with priority",
    enabled: true,
    runsToday: 24,
    lastRun: "2 mins ago",
  },
  {
    id: 3,
    name: "Meeting Follow-up",
    description: "Send follow-up reminders after meetings",
    trigger: "30 mins after meeting ends",
    action: "Create follow-up task",
    enabled: true,
    runsToday: 3,
    lastRun: "1 hour ago",
  },
  {
    id: 4,
    name: "Weekly Report",
    description: "Compile weekly productivity report",
    trigger: "Every Friday at 5:00 PM",
    action: "Generate and send report",
    enabled: false,
    runsToday: 0,
  },
  {
    id: 5,
    name: "Task Deadline Alert",
    description: "Alert before task deadlines",
    trigger: "24 hours before deadline",
    action: "Send notification",
    enabled: true,
    runsToday: 5,
    lastRun: "30 mins ago",
  },
];

const WorkflowAutomation = () => {
  const [automationList, setAutomationList] = useState(automations);
  const { toast } = useToast();

  const toggleAutomation = (id: number) => {
    setAutomationList(automationList.map(a =>
      a.id === id ? { ...a, enabled: !a.enabled } : a
    ));
    toast({
      title: "Automation updated",
      description: "Automation status has been changed.",
    });
  };

  const activeCount = automationList.filter(a => a.enabled).length;
  const totalRuns = automationList.reduce((sum, a) => sum + a.runsToday, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Workflow Automation</h2>
          <p className="text-muted-foreground">Rule-based automation for productivity routines</p>
        </div>
        <Button variant="glow">
          <Plus className="h-4 w-4 mr-2" />
          Create Automation
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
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
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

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
                p-5 rounded-xl transition-all duration-200 border
                ${automation.enabled 
                  ? "bg-secondary/30 border-border hover:border-primary/30" 
                  : "bg-secondary/10 border-border/50 opacity-60"
                }
              `}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`p-2 rounded-lg ${automation.enabled ? "bg-primary/20" : "bg-muted"}`}>
                      <Zap className={`h-4 w-4 ${automation.enabled ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{automation.name}</h3>
                      <p className="text-sm text-muted-foreground">{automation.description}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-3 flex-wrap">
                    <Badge variant="outline" className="bg-secondary/50">
                      {automation.trigger}
                    </Badge>
                    <ArrowRight className="h-3 w-3" />
                    <Badge variant="outline" className="bg-secondary/50">
                      {automation.action}
                    </Badge>
                  </div>

                  {automation.enabled && (
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>{automation.runsToday} runs today</span>
                      {automation.lastRun && (
                        <span>Last run: {automation.lastRun}</span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <Switch
                    checked={automation.enabled}
                    onCheckedChange={() => toggleAutomation(automation.id)}
                  />
                  <Button variant="ghost" size="icon">
                    <Settings className="h-4 w-4" />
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

export default WorkflowAutomation;
