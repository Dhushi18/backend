import { User, Shield, Link, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Settings = () => {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div><h2 className="text-2xl font-bold text-foreground">Settings & Profile</h2><p className="text-muted-foreground">Manage your account and preferences</p></div>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><User className="h-5 w-5 text-primary" />Profile Information</CardTitle></CardHeader><CardContent className="space-y-6"><div className="flex items-center gap-6"><Avatar className="h-20 w-20 border-2 border-primary/20"><AvatarFallback className="bg-primary/20 text-primary text-xl">JD</AvatarFallback></Avatar><Button variant="outline">Change Avatar</Button></div><div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div className="space-y-2"><Label>Full Name</Label><Input defaultValue="John Doe" /></div><div className="space-y-2"><Label>Email</Label><Input defaultValue="john@example.com" type="email" /></div></div><Button variant="glow">Save Changes</Button></CardContent></Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Link className="h-5 w-5 text-primary" />Integrations</CardTitle></CardHeader><CardContent className="space-y-4">{["Google Calendar", "Gmail", "Slack"].map(name => (<div key={name} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-primary/10"><Link className="h-4 w-4 text-primary" /></div><span className="font-medium">{name}</span></div><Button variant="outline" size="sm">Connect</Button></div>))}</CardContent></Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Bell className="h-5 w-5 text-primary" />Notifications</CardTitle></CardHeader><CardContent className="space-y-4">{["Email notifications", "Push notifications", "AI suggestions"].map(label => (<div key={label} className="flex items-center justify-between"><span className="text-foreground">{label}</span><Switch defaultChecked /></div>))}</CardContent></Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Shield className="h-5 w-5 text-primary" />Security</CardTitle></CardHeader><CardContent className="space-y-4"><Button variant="outline">Change Password</Button><div className="flex items-center justify-between"><span>Two-factor authentication</span><Switch /></div></CardContent></Card>
    </div>
  );
};

export default Settings;
