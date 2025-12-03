import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { 
  Sparkles, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Calendar,
  ArrowRight,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const stats = [
  { label: "Skills Offered", value: "5", icon: BookOpen, trend: "+2 this week" },
  { label: "Skills Wanted", value: "3", icon: TrendingUp, trend: "+1 this week" },
  { label: "Active Matches", value: "8", icon: Users, trend: "+3 this month" },
  { label: "Sessions Completed", value: "24", icon: Calendar, trend: "+5 this week" },
];

const suggestedMatches = [
  {
    name: "Emily Watson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    teaches: "Spanish",
    wants: "JavaScript",
    matchScore: 95,
  },
  {
    name: "David Kim",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    teaches: "Piano",
    wants: "React",
    matchScore: 88,
  },
  {
    name: "Lisa Thompson",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    teaches: "Photography",
    wants: "Python",
    matchScore: 82,
  },
];

const upcomingSessions = [
  { title: "JavaScript Basics", partner: "Emily Watson", time: "Today, 3:00 PM" },
  { title: "Spanish Conversation", partner: "Emily Watson", time: "Tomorrow, 10:00 AM" },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold">Welcome back, Alex!</h1>
            <p className="text-muted-foreground">Here's what's happening with your skill exchanges</p>
          </div>
          <Button variant="hero" asChild>
            <Link to="/matchmaking">
              Find New Partners
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="p-6 bg-card rounded-2xl shadow-card card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs text-accent font-medium">{stat.trend}</span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* AI Skill Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1 p-6 rounded-2xl shadow-card overflow-hidden"
            style={{ background: "var(--gradient-hero)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">AI Skill Score</h3>
                <p className="text-sm text-primary-foreground/70">Your learning progress</p>
              </div>
            </div>
            <div className="text-center py-4">
              <div className="text-6xl font-bold text-primary-foreground mb-2">87</div>
              <div className="text-primary-foreground/80 text-sm">Excellent learner</div>
              <div className="mt-4 w-full bg-primary-foreground/20 rounded-full h-2">
                <div className="bg-primary-foreground rounded-full h-2" style={{ width: "87%" }} />
              </div>
            </div>
            <p className="text-xs text-primary-foreground/60 text-center mt-4">
              Based on session completion, reviews, and engagement
            </p>
          </motion.div>

          {/* Suggested Matches */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 p-6 bg-card rounded-2xl shadow-card"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Suggested Matches</h3>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/matchmaking">View All</Link>
              </Button>
            </div>
            <div className="space-y-4">
              {suggestedMatches.map((match) => (
                <div
                  key={match.name}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                  <img
                    src={match.image}
                    alt={match.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{match.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Teaches <span className="text-accent font-medium">{match.teaches}</span> • Wants <span className="text-primary font-medium">{match.wants}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium text-accent">{match.matchScore}%</div>
                    <Button size="sm" variant="accent">Connect</Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Upcoming Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 bg-card rounded-2xl shadow-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Upcoming Sessions</h3>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/scheduler">View Calendar</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {upcomingSessions.map((session) => (
              <div
                key={session.title}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{session.title}</div>
                  <div className="text-sm text-muted-foreground">
                    with {session.partner} • {session.time}
                  </div>
                </div>
                <Button variant="outline" size="sm">Join</Button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
