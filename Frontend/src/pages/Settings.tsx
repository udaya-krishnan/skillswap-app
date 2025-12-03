import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  User, 
  Bell, 
  Shield, 
  Palette,
  Globe,
  LogOut,
  Moon,
  Sun,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const settingsSections = [
  { id: "account", name: "Account", icon: User },
  { id: "notifications", name: "Notifications", icon: Bell },
  { id: "privacy", name: "Privacy & Security", icon: Shield },
  { id: "appearance", name: "Appearance", icon: Palette },
  { id: "language", name: "Language & Region", icon: Globe },
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState("account");
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    matches: true,
    sessions: true,
    messages: true,
  });

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Settings Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:w-64 shrink-0"
          >
            <nav className="space-y-1">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <section.icon className="w-5 h-5" />
                  {section.name}
                </button>
              ))}
              <Link
                to="/"
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </Link>
            </nav>
          </motion.div>

          {/* Settings Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1"
          >
            {/* Account Settings */}
            {activeSection === "account" && (
              <div className="space-y-6">
                <div className="p-6 bg-card rounded-2xl shadow-card space-y-5">
                  <h2 className="text-lg font-semibold">Account Information</h2>
                  
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" defaultValue="Alex Johnson" className="h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" defaultValue="alex@example.com" className="h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input id="username" defaultValue="@alexjohnson" className="h-12 rounded-xl" />
                  </div>

                  <Button className="rounded-xl">Save Changes</Button>
                </div>

                <div className="p-6 bg-card rounded-2xl shadow-card space-y-5">
                  <h2 className="text-lg font-semibold">Change Password</h2>
                  
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input id="currentPassword" type="password" className="h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input id="newPassword" type="password" className="h-12 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input id="confirmPassword" type="password" className="h-12 rounded-xl" />
                  </div>

                  <Button variant="outline" className="rounded-xl">Update Password</Button>
                </div>

                <div className="p-6 bg-destructive/5 border border-destructive/20 rounded-2xl space-y-4">
                  <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
                  <p className="text-sm text-muted-foreground">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <Button variant="destructive" className="rounded-xl">
                    Delete Account
                  </Button>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeSection === "notifications" && (
              <div className="p-6 bg-card rounded-2xl shadow-card space-y-6">
                <h2 className="text-lg font-semibold">Notification Preferences</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Email Notifications</div>
                      <div className="text-sm text-muted-foreground">Receive updates via email</div>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Push Notifications</div>
                      <div className="text-sm text-muted-foreground">Receive browser push notifications</div>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Match Notifications</div>
                      <div className="text-sm text-muted-foreground">Get notified about new matches</div>
                    </div>
                    <Switch
                      checked={notifications.matches}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, matches: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Session Reminders</div>
                      <div className="text-sm text-muted-foreground">Get reminded before sessions</div>
                    </div>
                    <Switch
                      checked={notifications.sessions}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, sessions: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium">Message Notifications</div>
                      <div className="text-sm text-muted-foreground">Get notified about new messages</div>
                    </div>
                    <Switch
                      checked={notifications.messages}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, messages: checked })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Privacy Settings */}
            {activeSection === "privacy" && (
              <div className="space-y-6">
                <div className="p-6 bg-card rounded-2xl shadow-card space-y-4">
                  <h2 className="text-lg font-semibold">Privacy Settings</h2>
                  
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Profile Visibility</div>
                      <div className="text-sm text-muted-foreground">Make your profile visible to others</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <div>
                      <div className="font-medium">Show Online Status</div>
                      <div className="text-sm text-muted-foreground">Let others see when you're online</div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between py-3">
                    <div>
                      <div className="font-medium">Allow Messages from Non-Matches</div>
                      <div className="text-sm text-muted-foreground">Receive messages from anyone</div>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="p-6 bg-card rounded-2xl shadow-card space-y-4">
                  <h2 className="text-lg font-semibold">Security</h2>
                  
                  <button className="w-full flex items-center justify-between py-3 border-b border-border hover:bg-muted/50 rounded-lg px-2 transition-colors">
                    <div className="text-left">
                      <div className="font-medium">Two-Factor Authentication</div>
                      <div className="text-sm text-muted-foreground">Add an extra layer of security</div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </button>

                  <button className="w-full flex items-center justify-between py-3 hover:bg-muted/50 rounded-lg px-2 transition-colors">
                    <div className="text-left">
                      <div className="font-medium">Active Sessions</div>
                      <div className="text-sm text-muted-foreground">Manage your active sessions</div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeSection === "appearance" && (
              <div className="p-6 bg-card rounded-2xl shadow-card space-y-6">
                <h2 className="text-lg font-semibold">Appearance</h2>
                
                <div>
                  <div className="font-medium mb-4">Theme</div>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => {
                        setDarkMode(false);
                        document.documentElement.classList.remove("dark");
                      }}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-3",
                        !darkMode ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                      )}
                    >
                      <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center">
                        <Sun className="w-6 h-6" />
                      </div>
                      <span className="font-medium">Light</span>
                    </button>
                    <button
                      onClick={() => {
                        setDarkMode(true);
                        document.documentElement.classList.add("dark");
                      }}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-3",
                        darkMode ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground"
                      )}
                    >
                      <div className="w-12 h-12 rounded-xl bg-foreground border border-border flex items-center justify-center">
                        <Moon className="w-6 h-6 text-background" />
                      </div>
                      <span className="font-medium">Dark</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Language Settings */}
            {activeSection === "language" && (
              <div className="p-6 bg-card rounded-2xl shadow-card space-y-6">
                <h2 className="text-lg font-semibold">Language & Region</h2>
                
                <div className="space-y-2">
                  <Label>Language</Label>
                  <select className="w-full h-12 px-4 rounded-xl border border-input bg-background">
                    <option>English (US)</option>
                    <option>English (UK)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Portuguese</option>
                    <option>Japanese</option>
                    <option>Chinese (Simplified)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <select className="w-full h-12 px-4 rounded-xl border border-input bg-background">
                    <option>Pacific Time (PT)</option>
                    <option>Mountain Time (MT)</option>
                    <option>Central Time (CT)</option>
                    <option>Eastern Time (ET)</option>
                    <option>UTC</option>
                    <option>Central European Time (CET)</option>
                    <option>Japan Standard Time (JST)</option>
                  </select>
                </div>

                <Button className="rounded-xl">Save Preferences</Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
