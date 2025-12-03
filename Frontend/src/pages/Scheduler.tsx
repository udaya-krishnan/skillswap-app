import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Clock,
  Video,
  MapPin
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
];

const scheduledSessions = [
  {
    id: 1,
    title: "JavaScript Basics",
    partner: "Emily Watson",
    partnerImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    date: "2024-01-15",
    time: "3:00 PM",
    duration: "1 hour",
    type: "video",
  },
  {
    id: 2,
    title: "Spanish Conversation",
    partner: "Emily Watson",
    partnerImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    date: "2024-01-16",
    time: "10:00 AM",
    duration: "1 hour",
    type: "video",
  },
  {
    id: 3,
    title: "Piano Lesson",
    partner: "David Kim",
    partnerImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    date: "2024-01-17",
    time: "4:00 PM",
    duration: "1.5 hours",
    type: "in-person",
  },
];

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const currentDate = new Date();

function generateCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDay = firstDay.getDay();
  
  const days = [];
  
  // Previous month days
  const prevMonthLastDay = new Date(year, month, 0).getDate();
  for (let i = startingDay - 1; i >= 0; i--) {
    days.push({ day: prevMonthLastDay - i, isCurrentMonth: false });
  }
  
  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({ day: i, isCurrentMonth: true });
  }
  
  // Next month days
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({ day: i, isCurrentMonth: false });
  }
  
  return days;
}

export default function Scheduler() {
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth());
  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());
  const [selectedDate, setSelectedDate] = useState<number | null>(null);

  const days = generateCalendarDays(currentYear, currentMonth);
  const monthName = new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long' });

  const goToPrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold">Session Scheduler</h1>
            <p className="text-muted-foreground">Plan and manage your skill exchange sessions</p>
          </div>
          <Button variant="hero">
            <Plus className="w-4 h-4 mr-2" />
            Book Session
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 p-6 bg-card rounded-2xl shadow-card"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">{monthName} {currentYear}</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={goToPrevMonth} className="rounded-xl">
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" onClick={goToNextMonth} className="rounded-xl">
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {daysOfWeek.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, idx) => {
                const isToday = day.isCurrentMonth && 
                  day.day === currentDate.getDate() && 
                  currentMonth === currentDate.getMonth() && 
                  currentYear === currentDate.getFullYear();
                const isSelected = selectedDate === day.day && day.isCurrentMonth;
                const hasSession = day.isCurrentMonth && [15, 16, 17].includes(day.day);
                
                return (
                  <button
                    key={idx}
                    onClick={() => day.isCurrentMonth && setSelectedDate(day.day)}
                    className={cn(
                      "aspect-square rounded-xl flex flex-col items-center justify-center text-sm transition-all duration-200 relative",
                      !day.isCurrentMonth && "text-muted-foreground/40",
                      day.isCurrentMonth && "hover:bg-muted",
                      isToday && "bg-primary/10 text-primary font-semibold",
                      isSelected && "bg-primary text-primary-foreground font-semibold hover:bg-primary"
                    )}
                  >
                    {day.day}
                    {hasSession && !isSelected && (
                      <div className="absolute bottom-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Time Slots */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-card rounded-2xl shadow-card"
          >
            <h3 className="font-semibold mb-4">Available Time Slots</h3>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <Button
                  key={slot}
                  variant="outline"
                  className="rounded-xl justify-start"
                >
                  <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                  {slot}
                </Button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Upcoming Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 bg-card rounded-2xl shadow-card"
        >
          <h3 className="text-lg font-semibold mb-4">Upcoming Sessions</h3>
          <div className="space-y-4">
            {scheduledSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <img
                  src={session.partnerImage}
                  alt={session.partner}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium">{session.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    with {session.partner}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <div className="font-medium">{session.date}</div>
                  <div className="text-muted-foreground flex items-center gap-1 justify-end">
                    <Clock className="w-3 h-3" />
                    {session.time} • {session.duration}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {session.type === "video" ? (
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Video className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-accent/10 text-accent">
                      <MapPin className="w-4 h-4" />
                    </div>
                  )}
                  <Button variant="outline" size="sm" className="rounded-xl">
                    Reschedule
                  </Button>
                  <Button size="sm" className="rounded-xl">
                    Join
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
