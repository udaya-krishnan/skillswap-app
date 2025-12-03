import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Send, 
  Paperclip, 
  Smile,
  MoreVertical,
  Phone,
  Video,
  Check,
  CheckCheck
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const conversations = [
  {
    id: 1,
    name: "Emily Watson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    lastMessage: "See you tomorrow for our session!",
    time: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "David Kim",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    lastMessage: "Thanks for the React tips!",
    time: "1h ago",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Lisa Thompson",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    lastMessage: "The photography lesson was amazing",
    time: "3h ago",
    unread: 0,
    online: false,
  },
  {
    id: 4,
    name: "Marcus Johnson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    lastMessage: "Let me know when you're free",
    time: "1d ago",
    unread: 0,
    online: false,
  },
];

const messages = [
  {
    id: 1,
    sender: "them",
    text: "Hey! I'm really excited about our Spanish-JavaScript exchange!",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "me",
    text: "Me too! I've been wanting to learn Spanish for a while now. When would you like to start?",
    time: "10:32 AM",
    read: true,
  },
  {
    id: 3,
    sender: "them",
    text: "How about tomorrow at 3 PM? We can do 30 mins of Spanish, then 30 mins of JavaScript.",
    time: "10:35 AM",
  },
  {
    id: 4,
    sender: "me",
    text: "That sounds perfect! I'll prepare some beginner JavaScript concepts for you.",
    time: "10:36 AM",
    read: true,
  },
  {
    id: 5,
    sender: "them",
    text: "Great! I'll have some basic Spanish vocabulary and phrases ready. ¡Hasta mañana!",
    time: "10:38 AM",
  },
  {
    id: 6,
    sender: "me",
    text: "Haha, I understood that! See you tomorrow 😊",
    time: "10:40 AM",
    read: true,
  },
  {
    id: 7,
    sender: "them",
    text: "See you tomorrow for our session!",
    time: "10:42 AM",
  },
];

export default function Chat() {
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState("");

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-7rem)] flex rounded-2xl overflow-hidden bg-card shadow-card">
        {/* Conversations List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-80 border-r border-border flex flex-col"
        >
          <div className="p-4 border-b border-border">
            <h2 className="text-lg font-semibold mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search conversations..."
                className="pl-9 h-10 rounded-xl"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedChat(conv)}
                className={cn(
                  "w-full p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors text-left",
                  selectedChat.id === conv.id && "bg-muted"
                )}
              >
                <div className="relative">
                  <img
                    src={conv.image}
                    alt={conv.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-card" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium truncate">{conv.name}</span>
                    <span className="text-xs text-muted-foreground">{conv.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-xs text-primary-foreground font-medium">
                    {conv.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Chat Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex-1 flex flex-col"
        >
          {/* Chat Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-border">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={selectedChat.image}
                  alt={selectedChat.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                {selectedChat.online && (
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent rounded-full border-2 border-card" />
                )}
              </div>
              <div>
                <h3 className="font-semibold">{selectedChat.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {selectedChat.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Phone className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <Video className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex",
                  msg.sender === "me" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[70%] px-4 py-3 rounded-2xl",
                    msg.sender === "me"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-muted rounded-bl-md"
                  )}
                >
                  <p className="text-sm">{msg.text}</p>
                  <div className={cn(
                    "flex items-center gap-1 mt-1",
                    msg.sender === "me" ? "justify-end" : "justify-start"
                  )}>
                    <span className={cn(
                      "text-xs",
                      msg.sender === "me" ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}>
                      {msg.time}
                    </span>
                    {msg.sender === "me" && (
                      msg.read ? (
                        <CheckCheck className="w-4 h-4 text-primary-foreground/70" />
                      ) : (
                        <Check className="w-4 h-4 text-primary-foreground/70" />
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="rounded-xl shrink-0">
                <Paperclip className="w-5 h-5" />
              </Button>
              <Input
                placeholder="Type a message..."
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                className="flex-1 h-12 rounded-xl"
              />
              <Button variant="ghost" size="icon" className="rounded-xl shrink-0">
                <Smile className="w-5 h-5" />
              </Button>
              <Button size="icon" className="rounded-xl shrink-0 h-12 w-12">
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
