import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  Bell, 
  UserPlus, 
  Calendar, 
  MessageSquare,
  CheckCircle2,
  Star,
  Clock,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils";

const notifications = [
  {
    id: 1,
    type: "match",
    icon: UserPlus,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    title: "New Match Request",
    description: "Sarah Chen wants to swap skills with you. She teaches Mandarin and wants to learn JavaScript.",
    time: "5 minutes ago",
    unread: true,
    action: "View Profile",
  },
  {
    id: 2,
    type: "accepted",
    icon: CheckCircle2,
    iconColor: "text-accent",
    iconBg: "bg-accent/10",
    title: "Match Accepted!",
    description: "Emily Watson accepted your skill swap request. You can now start scheduling sessions.",
    time: "1 hour ago",
    unread: true,
    action: "Schedule Session",
  },
  {
    id: 3,
    type: "session",
    icon: Calendar,
    iconColor: "text-secondary",
    iconBg: "bg-secondary/10",
    title: "Upcoming Session Reminder",
    description: "Your JavaScript Basics session with Emily Watson starts in 30 minutes.",
    time: "2 hours ago",
    unread: true,
    action: "Join Session",
  },
  {
    id: 4,
    type: "message",
    icon: MessageSquare,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    title: "New Message",
    description: "David Kim sent you a message: \"Thanks for the great lesson yesterday!\"",
    time: "3 hours ago",
    unread: false,
    action: "Reply",
  },
  {
    id: 5,
    type: "review",
    icon: Star,
    iconColor: "text-secondary",
    iconBg: "bg-secondary/10",
    title: "New Review",
    description: "Lisa Thompson left you a 5-star review for your Python teaching session.",
    time: "5 hours ago",
    unread: false,
    action: "View Review",
  },
  {
    id: 6,
    type: "reminder",
    icon: Clock,
    iconColor: "text-muted-foreground",
    iconBg: "bg-muted",
    title: "Complete Your Profile",
    description: "Add more skills to your profile to get better match recommendations.",
    time: "1 day ago",
    unread: false,
    action: "Update Profile",
  },
];

export default function Notifications() {
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount > 0 
                ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}`
                : "You're all caught up!"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl">
              Mark all as read
            </Button>
            <Button variant="ghost" size="icon" className="rounded-xl">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Notifications List */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          {notifications.map((notification, idx) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * idx }}
              className={cn(
                "p-5 bg-card rounded-2xl shadow-card card-hover flex items-start gap-4",
                notification.unread && "border-l-4 border-primary"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                notification.iconBg
              )}>
                <notification.icon className={cn("w-6 h-6", notification.iconColor)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className={cn(
                      "font-medium",
                      notification.unread && "font-semibold"
                    )}>
                      {notification.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.description}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {notification.time}
                  </span>
                </div>
                <div className="mt-3">
                  <Button variant="outline" size="sm" className="rounded-xl">
                    {notification.action}
                  </Button>
                </div>
              </div>
              {notification.unread && (
                <div className="w-2.5 h-2.5 bg-primary rounded-full flex-shrink-0 mt-2" />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="ghost" className="rounded-xl">
            Load more notifications
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
