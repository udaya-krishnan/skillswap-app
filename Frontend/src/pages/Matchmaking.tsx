import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  Sparkles, 
  Star,
  MessageSquare,
  ArrowRight
} from "lucide-react";
import { useState } from "react";

const skillLevels = ["All Levels", "Beginner", "Intermediate", "Advanced", "Expert"];

const matches = [
  {
    id: 1,
    name: "Emily Watson",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    teaches: ["Spanish", "French"],
    wants: ["JavaScript", "React"],
    level: "Intermediate",
    matchScore: 95,
    rating: 4.9,
    sessions: 48,
    bio: "Language teacher passionate about tech. Let's exchange skills!",
    aiRecommended: true,
  },
  {
    id: 2,
    name: "David Kim",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    teaches: ["Piano", "Music Theory"],
    wants: ["React", "Node.js"],
    level: "Advanced",
    matchScore: 88,
    rating: 4.8,
    sessions: 32,
    bio: "Professional musician exploring the world of web development.",
    aiRecommended: true,
  },
  {
    id: 3,
    name: "Lisa Thompson",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    teaches: ["Photography", "Photo Editing"],
    wants: ["Python", "Data Science"],
    level: "Expert",
    matchScore: 82,
    rating: 4.7,
    sessions: 56,
    bio: "Award-winning photographer eager to learn programming.",
    aiRecommended: false,
  },
  {
    id: 4,
    name: "Marcus Johnson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    teaches: ["Guitar", "Songwriting"],
    wants: ["TypeScript", "Vue.js"],
    level: "Intermediate",
    matchScore: 79,
    rating: 4.9,
    sessions: 41,
    bio: "Indie musician and aspiring developer. Music meets code!",
    aiRecommended: false,
  },
  {
    id: 5,
    name: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    teaches: ["Mandarin", "Calligraphy"],
    wants: ["JavaScript", "Web Design"],
    level: "Advanced",
    matchScore: 91,
    rating: 5.0,
    sessions: 63,
    bio: "Native Mandarin speaker, teaching Chinese culture through language.",
    aiRecommended: true,
  },
  {
    id: 6,
    name: "James Wilson",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    teaches: ["Cooking", "Baking"],
    wants: ["Python", "Machine Learning"],
    level: "Beginner",
    matchScore: 74,
    rating: 4.6,
    sessions: 28,
    bio: "Professional chef curious about AI and automation.",
    aiRecommended: false,
  },
];

export default function Matchmaking() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");

  const filteredMatches = matches.filter((match) => {
    const matchesSearch = 
      match.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.teaches.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())) ||
      match.wants.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLevel = selectedLevel === "All Levels" || match.level === selectedLevel;
    
    return matchesSearch && matchesLevel;
  });

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold">Find Skill Partners</h1>
          <p className="text-muted-foreground">Discover the perfect match for your skill exchange journey</p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by name or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-xl"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {skillLevels.map((level) => (
              <Button
                key={level}
                variant={selectedLevel === level ? "default" : "outline"}
                onClick={() => setSelectedLevel(level)}
                className="whitespace-nowrap rounded-xl"
              >
                {level}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* AI Recommended Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold">AI Recommended for You</h2>
          </div>
        </motion.div>

        {/* Match Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredMatches.map((match, idx) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="p-6 bg-card rounded-2xl shadow-card card-hover relative overflow-hidden"
            >
              {match.aiRecommended && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium">
                  <Sparkles className="w-3 h-3" />
                  AI Pick
                </div>
              )}
              
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={match.image}
                  alt={match.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg truncate">{match.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span>{match.rating}</span>
                    <span>•</span>
                    <span>{match.sessions} sessions</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {match.bio}
              </p>

              <div className="space-y-3 mb-4">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Teaches</div>
                  <div className="flex flex-wrap gap-1">
                    {match.teaches.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-accent/10 text-accent rounded-lg text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Wants to Learn</div>
                  <div className="flex flex-wrap gap-1">
                    {match.wants.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-primary/10 text-primary rounded-lg text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="text-sm">
                  <span className="text-muted-foreground">Match: </span>
                  <span className="font-semibold text-accent">{match.matchScore}%</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="rounded-xl">
                    <MessageSquare className="w-4 h-4" />
                  </Button>
                  <Button size="sm" className="rounded-xl">
                    Request Swap
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredMatches.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No matches found. Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
