import { useState } from "react";
import { User, Shield, Link, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const Settings = () => {
  const [profile, setProfile] = useState({ name: "Current User", email: "user@example.com" });
  const [integrations, setIntegrations] = useState({
    "Google Calendar": false,
    "Gmail": false,
    "Slack": false
  });
  const [notifications, setNotifications] = useState({
    "Email notifications": true,
    "Push notifications": true,
    "AI suggestions": true
  });
  const [security, setSecurity] = useState({ twoFactor: false });
  const [saved, setSaved] = useState(false);
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const saveProfile = () => {
    // Simulate API call
    console.log('Saving profile:', profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleIntegration = (name: string) => {
    const isConnecting = !integrations[name];
    setIntegrations(prev => ({ ...prev, [name]: isConnecting }));
    console.log(`${isConnecting ? 'Connecting to' : 'Disconnecting from'} ${name}`);
  };

  const toggleNotification = (name: string) => {
    setNotifications(prev => ({ ...prev, [name]: !prev[name] }));
    console.log(`${name} ${notifications[name] ? 'disabled' : 'enabled'}`);
  };

  const changePassword = () => {
    setPasswordDialogOpen(true);
  };

  const handlePasswordChange = () => {
    if (currentPassword && newPassword) {
      console.log('Password changed successfully');
      setPasswordDialogOpen(false);
      setCurrentPassword("");
      setNewPassword("");
    }
  };

  const changeAvatar = () => {
    console.log('Opening avatar upload dialog');
    // Create file input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log('Selected file:', file.name);
      }
    };
    input.click();
  };
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Settings & Profile</h2>
        <p className="text-muted-foreground text-sm sm:text-base">
          Manage your account and preferences
        </p>
      </div>
      {/* Profile Information */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Profile Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <Avatar className="h-20 w-20 border-2 border-primary/20">
              <AvatarFallback className="bg-primary/20 text-primary text-xl">CU</AvatarFallback>
            </Avatar>
            <Button variant="outline" onClick={changeAvatar} className="w-full sm:w-auto">Change Avatar</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                value={profile.email}
                type="email"
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
          </div>
          <Button variant="glow" className="w-full sm:w-auto" onClick={saveProfile}>
            {saved ? "Saved!" : "Save Changes"}
          </Button>
        </CardContent>
      </Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Link className="h-5 w-5 text-primary" />Integrations</CardTitle></CardHeader><CardContent className="space-y-4">{Object.entries(integrations).map(([name, connected]) => (<div key={name} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30"><div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-primary/10"><Link className="h-4 w-4 text-primary" /></div><span className="font-medium">{name}</span></div><Button variant={connected ? "destructive" : "outline"} size="sm" onClick={() => toggleIntegration(name)}>{connected ? "Disconnect" : "Connect"}</Button></div>))}</CardContent></Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Bell className="h-5 w-5 text-primary" />Notifications</CardTitle></CardHeader><CardContent className="space-y-4">{Object.entries(notifications).map(([label, enabled]) => (<div key={label} className="flex items-center justify-between"><span className="text-foreground">{label}</span><Switch checked={enabled} onCheckedChange={() => toggleNotification(label)} /></div>))}</CardContent></Card>

      <Card className="glass-card"><CardHeader><CardTitle className="text-lg flex items-center gap-2"><Shield className="h-5 w-5 text-primary" />Security</CardTitle></CardHeader><CardContent className="space-y-4"><Button variant="outline" onClick={changePassword}>Change Password</Button><div className="flex items-center justify-between"><span>Two-factor authentication</span><Switch checked={security.twoFactor} onCheckedChange={(checked) => { setSecurity({ twoFactor: checked }); console.log(`Two-factor authentication ${checked ? 'enabled' : 'disabled'}`); }} /></div></CardContent></Card>

      {/* Password Change Dialog */}
      <Dialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input
                id="current-password"
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input
                id="new-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="flex gap-2 pt-4">
              <Button onClick={handlePasswordChange} className="flex-1" disabled={!currentPassword || !newPassword}>Change Password</Button>
              <Button variant="outline" onClick={() => setPasswordDialogOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Settings;
