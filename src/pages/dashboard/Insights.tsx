import { TrendingUp, TrendingDown, BarChart3, Target, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Insights = () => {
  const weeklyData = [
    { day: "Mon", value: 85 }, { day: "Tue", value: 72 }, { day: "Wed", value: 90 },
    { day: "Thu", value: 78 }, { day: "Fri", value: 95 }, { day: "Sat", value: 45 }, { day: "Sun", value: 30 }
  ];
  const maxValue = Math.max(...weeklyData.map(d => d.value));

  return (
    <div className="space-y-6 animate-fade-in">
      <div><h2 className="text-2xl font-bold text-foreground">Insights & Analytics</h2><p className="text-muted-foreground">Track your productivity and get AI improvement tips</p></div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card"><CardContent className="p-6 text-center"><div className="w-24 h-24 mx-auto mb-4 rounded-full border-4 border-primary flex items-center justify-center bg-primary/10"><span className="text-3xl font-bold text-primary">87</span></div><p className="font-medium text-foreground">Productivity Score</p><p className="text-sm text-success flex items-center justify-center gap-1 mt-1"><TrendingUp className="h-3 w-3" />+5% from last week</p></CardContent></Card>
        <Card className="glass-card"><CardContent className="p-6"><CardTitle className="text-sm mb-4">Weekly Trend</CardTitle><div className="flex items-end gap-2 h-32">{weeklyData.map(d => (<div key={d.day} className="flex-1 flex flex-col items-center gap-1"><div className="w-full bg-primary/20 rounded-t" style={{height: `${(d.value / maxValue) * 100}%`}}><div className="w-full h-full bg-primary rounded-t" /></div><span className="text-xs text-muted-foreground">{d.day}</span></div>))}</div></CardContent></Card>
        <Card className="glass-card"><CardContent className="p-6 space-y-4"><CardTitle className="text-sm">AI Tips</CardTitle><div className="space-y-3">{["Schedule deep work in morning for +20% focus", "Group similar tasks to reduce context switching", "Take breaks every 90 mins for sustained energy"].map((tip, i) => (<div key={i} className="flex gap-2 text-sm"><Zap className="h-4 w-4 text-primary shrink-0 mt-0.5" /><span className="text-muted-foreground">{tip}</span></div>))}</div></CardContent></Card>
      </div>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Target className="h-5 w-5 text-primary" />Goals Progress</CardTitle></CardHeader><CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">{[{ label: "Complete 30 tasks", current: 24, target: 30 }, { label: "Attend 10 meetings", current: 8, target: 10 }, { label: "Process 200 emails", current: 156, target: 200 }, { label: "Save 5 hours", current: 4.2, target: 5 }].map(g => (<div key={g.label} className="space-y-2"><div className="flex justify-between text-sm"><span className="text-muted-foreground">{g.label}</span><span className="text-foreground font-medium">{g.current}/{g.target}</span></div><Progress value={(g.current / g.target) * 100} className="h-2" /></div>))}</CardContent></Card>
    </div>
  );
};

export default Insights;
