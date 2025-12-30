import { useState } from "react";
import { Mail, Star, Archive, Trash2, Reply, AlertCircle, Clock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Email {
  id: number;
  from: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  starred: boolean;
  priority: "urgent" | "normal" | "low";
  aiSummary?: string;
  aiAction?: string;
}

const emails: Email[] = [
  {
    id: 1,
    from: "Sarah Johnson",
    email: "sarah@company.com",
    subject: "Q4 Budget Approval Required",
    preview: "Hi John, I need your approval on the Q4 budget proposal by end of day...",
    time: "10:30 AM",
    starred: true,
    priority: "urgent",
    aiSummary: "Budget approval request with EOD deadline",
    aiAction: "Approve or discuss budget concerns",
  },
  {
    id: 2,
    from: "Marketing Team",
    email: "marketing@company.com",
    subject: "Campaign Results - November 2024",
    preview: "The November campaign results are in! We've seen a 23% increase in...",
    time: "9:15 AM",
    starred: false,
    priority: "normal",
    aiSummary: "23% increase in campaign performance",
  },
  {
    id: 3,
    from: "David Chen",
    email: "david.chen@partner.com",
    subject: "Partnership Proposal",
    preview: "Following our discussion last week, I wanted to share our partnership...",
    time: "Yesterday",
    starred: true,
    priority: "normal",
    aiSummary: "Partnership proposal follow-up",
    aiAction: "Schedule meeting to discuss terms",
  },
  {
    id: 4,
    from: "HR Department",
    email: "hr@company.com",
    subject: "Holiday Schedule Reminder",
    preview: "This is a reminder about the upcoming holiday schedule...",
    time: "Yesterday",
    starred: false,
    priority: "low",
  },
];

const priorityStyles = {
  urgent: "bg-destructive/20 text-destructive border-destructive/30",
  normal: "bg-info/20 text-info border-info/30",
  low: "bg-muted text-muted-foreground border-muted",
};

const EmailIntelligence = () => {
  const [emailList, setEmailList] = useState(emails);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  const toggleStar = (id: number) => {
    setEmailList(emailList.map(email =>
      email.id === id ? { ...email, starred: !email.starred } : email
    ));
  };

  const archiveEmail = (id: number) => {
    setEmailList(emailList.filter(email => email.id !== id));
  };

  const replyToEmail = (id: number) => {
    const email = emailList.find(e => e.id === id);
    if (email) {
      window.location.href = `mailto:${email.email}?subject=Re: ${email.subject}`;
    }
  };

  const urgentCount = emailList.filter(e => e.priority === "urgent").length;

  return (
    <div className="space-y-6 animate-fade-in">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Email Intelligence</h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            AI-powered email summaries and prioritization
          </p>
        </div>

        <Badge
          variant="outline"
          className={`${priorityStyles.urgent} self-start sm:self-auto`}
        >
          <AlertCircle className="h-3 w-3 mr-1" />
          {urgentCount} urgent
        </Badge>
      </div>

      {/* QUICK STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: "Unread", value: "12", icon: Mail },
          { label: "Starred", value: "5", icon: Star },
          { label: "Requires Action", value: "3", icon: Clock },
          { label: "Processed Today", value: "28", icon: CheckCircle2 },
        ].map((stat) => (
          <Card key={stat.label} className="glass-card">
            <CardContent className="p-3 sm:p-4 flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
                <stat.icon className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
              </div>

              <div>
                <p className="text-lg sm:text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* EMAIL LIST */}
      <Card className="glass-card">
        <CardHeader className="pb-3 sm:pb-4">
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Priority Inbox
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-2">
          {emailList.map((email) => (
            <div
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className="p-3 sm:p-4 rounded-lg transition-all duration-200 hover:bg-secondary/30 cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">

                {/* AVATAR */}
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10 border border-border shrink-0">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs sm:text-sm">
                    {email.from.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>

                {/* EMAIL CONTENT */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-medium text-foreground text-xs sm:text-sm truncate">
                      {email.from}
                    </span>

                    <Badge
                      variant="outline"
                      className={`text-xs ${priorityStyles[email.priority]} hidden sm:inline-flex`}
                    >
                      {email.priority}
                    </Badge>

                    <span className="text-xs text-muted-foreground sm:ml-auto">
                      {email.time}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-medium text-foreground mb-1 truncate">
                    {email.subject}
                  </p>

                  <p className="text-xs text-muted-foreground truncate hidden sm:block">
                    {email.preview}
                  </p>

                  {/* AI SUMMARY */}
                  {email.aiSummary && (
                    <div className="mt-2 p-2 rounded bg-primary/5 border border-primary/20">
                      <p className="text-xs text-primary font-medium mb-1">
                        AI Summary
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {email.aiSummary}
                      </p>

                      {email.aiAction && (
                        <p className="text-xs text-foreground mt-1">
                          <span className="text-primary">Suggested action:</span>{" "}
                          {email.aiAction}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* ACTIONS */}
                <div className="flex flex-row sm:flex-col gap-1 sm:gap-2 justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleStar(email.id)
                    }}
                    className={`h-8 w-8 ${email.starred
                      ? "text-warning"
                      : "text-muted-foreground"
                      }`}
                  >
                    <Star
                      className={`h-4 w-4 ${email.starred ? "fill-warning" : ""
                        }`}
                    />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      replyToEmail(email.id)
                    }}
                    className="text-muted-foreground hover:text-foreground h-8 w-8"
                  >
                    <Reply className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      archiveEmail(email.id)
                    }}
                    className="text-muted-foreground hover:text-foreground h-8 w-8"
                  >
                    <Archive className="h-3 w-3 sm:h-4 sm:w-4" />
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

export default EmailIntelligence;
