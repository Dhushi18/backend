import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, BarChart3, Target, Zap, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const Insights = () => {
  const [productivityScore, setProductivityScore] = useState(87);
  const [weeklyTrend, setWeeklyTrend] = useState(5);
  const [goals, setGoals] = useState([
    { label: "Complete 30 tasks", current: 24, target: 30 },
    { label: "Attend 10 meetings", current: 8, target: 10 },
    { label: "Process 200 emails", current: 156, target: 200 },
    { label: "Save 5 hours", current: 4.2, target: 5 }
  ]);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const updateMetrics = () => {
    setProductivityScore(prev => Math.max(0, Math.min(100, prev + Math.floor(Math.random() * 10) - 4)));
    setWeeklyTrend(Math.floor(Math.random() * 20) - 10);
    setGoals(prev => prev.map(goal => ({
      ...goal,
      current: Math.min(goal.target, goal.current + Math.random() * 2)
    })));
    setWeeklyData(prev => prev.map(day => ({
      ...day,
      value: Math.max(10, Math.min(100, day.value + Math.floor(Math.random() * 20) - 10))
    })));
    setLastUpdated(new Date());
  };

  useEffect(() => {
    const interval = setInterval(updateMetrics, 30000);
    return () => clearInterval(interval);
  }, []);
  const [weeklyData, setWeeklyData] = useState([
    { day: "Mon", value: 85 }, { day: "Tue", value: 72 }, { day: "Wed", value: 90 },
    { day: "Thu", value: 78 }, { day: "Fri", value: 95 }, { day: "Sat", value: 45 }, { day: "Sun", value: 30 }
  ]);

  const maxValue = Math.max(...weeklyData.map(d => d.value));

  return (
    <div className="space-y-6 animate-fade-in px-2 sm:px-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Insights & Analytics</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Track your productivity and get AI improvement tips
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Updated: {lastUpdated.toLocaleTimeString()}
          </span>
          <Button variant="outline" size="sm" onClick={updateMetrics}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {/* Productivity Score */}
        <Card className="glass-card">
          <CardContent className="p-4 sm:p-6 text-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 rounded-full border-4 border-primary flex items-center justify-center bg-primary/10">
              <span className="text-2xl sm:text-3xl font-bold text-primary">{productivityScore}</span>
            </div>
            <p className="font-medium text-foreground">Productivity Score</p>
            <p className={`text-xs sm:text-sm flex items-center justify-center gap-1 mt-1 ${weeklyTrend >= 0 ? 'text-success' : 'text-destructive'}`}>
              {weeklyTrend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {weeklyTrend >= 0 ? '+' : ''}{weeklyTrend}% from last week
            </p>
          </CardContent>
        </Card>

        {/* Weekly Trend */}
        <Card className="glass-card">
          <CardContent className="p-4 sm:p-6">
            <CardTitle className="text-sm sm:text-base mb-3 sm:mb-4">Weekly Trend</CardTitle>
            <div className="flex items-end gap-1 sm:gap-2 h-28 sm:h-32 overflow-x-auto">
              {weeklyData.map(d => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-primary rounded-t min-h-[4px]"
                    style={{ height: `${Math.max(4, (d.value / maxValue) * 120)}px` }}
                  />
                  <span className="text-xs text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Tips */}
        <Card className="glass-card">
          <CardContent className="p-4 sm:p-6 space-y-3">
            <CardTitle className="text-sm sm:text-base">AI Tips</CardTitle>
            <div className="space-y-2">
              {[
                "Schedule deep work in morning for +20% focus",
                "Group similar tasks to reduce context switching",
                "Take breaks every 90 mins for sustained energy"
              ].map((tip, i) => (
                <div key={i} className="flex gap-2 text-sm sm:text-base flex-wrap">
                  <Zap className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Progress */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Target className="h-5 w-5 text-primary" />
            Goals Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {goals.map(g => (
            <div key={g.label} className="space-y-1 sm:space-y-2">
              <div className="flex justify-between text-sm sm:text-base">
                <span className="text-muted-foreground">{g.label}</span>
                <span className="text-foreground font-medium">
                  {typeof g.current === 'number' && g.current % 1 !== 0 ? g.current.toFixed(1) : g.current}/{g.target}
                </span>
              </div>
              <Progress value={(g.current / g.target) * 100} className="h-2 sm:h-3" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>

  );
};

export default Insights;
