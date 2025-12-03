import { DashboardLayout } from "@/components/DashboardLayout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Plus, X, Save } from "lucide-react";
import { useState } from "react";

const initialTeachSkills = ["JavaScript", "React", "TypeScript"];
const initialLearnSkills = ["Spanish", "Guitar"];

export default function Profile() {
  const [teachSkills, setTeachSkills] = useState(initialTeachSkills);
  const [learnSkills, setLearnSkills] = useState(initialLearnSkills);
  const [newTeachSkill, setNewTeachSkill] = useState("");
  const [newLearnSkill, setNewLearnSkill] = useState("");

  const addTeachSkill = () => {
    if (newTeachSkill.trim()) {
      setTeachSkills([...teachSkills, newTeachSkill.trim()]);
      setNewTeachSkill("");
    }
  };

  const addLearnSkill = () => {
    if (newLearnSkill.trim()) {
      setLearnSkills([...learnSkills, newLearnSkill.trim()]);
      setNewLearnSkill("");
    }
  };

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
            <h1 className="text-3xl font-bold">Edit Profile</h1>
            <p className="text-muted-foreground">Manage your profile information and skills</p>
          </div>
          <Button variant="hero">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-card rounded-2xl shadow-card"
        >
          <h2 className="text-lg font-semibold mb-4">Profile Photo</h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
                alt="Profile"
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground shadow-md hover:bg-primary/90 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div>
              <p className="font-medium">Upload a new photo</p>
              <p className="text-sm text-muted-foreground">JPG, PNG or GIF. Max 2MB</p>
              <Button variant="outline" size="sm" className="mt-2">
                Upload Image
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Personal Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 bg-card rounded-2xl shadow-card space-y-5"
        >
          <h2 className="text-lg font-semibold">Personal Information</h2>
          
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Alex" className="h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Johnson" className="h-12 rounded-xl" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" defaultValue="alex@example.com" className="h-12 rounded-xl" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell others about yourself..."
              defaultValue="Full-stack developer passionate about teaching and learning new skills. Always excited to connect with fellow learners!"
              className="min-h-[120px] rounded-xl resize-none"
            />
            <p className="text-xs text-muted-foreground">Brief description for your profile. Max 200 characters.</p>
          </div>
        </motion.div>

        {/* Skills I Can Teach */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 bg-card rounded-2xl shadow-card"
        >
          <h2 className="text-lg font-semibold mb-4">Skills I Can Teach</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {teachSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-medium"
              >
                {skill}
                <button
                  onClick={() => setTeachSkills(teachSkills.filter((s) => s !== skill))}
                  className="hover:text-destructive transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a skill you can teach..."
              value={newTeachSkill}
              onChange={(e) => setNewTeachSkill(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addTeachSkill()}
              className="h-12 rounded-xl"
            />
            <Button onClick={addTeachSkill} className="h-12 rounded-xl px-6">
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Skills I Want to Learn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-6 bg-card rounded-2xl shadow-card"
        >
          <h2 className="text-lg font-semibold mb-4">Skills I Want to Learn</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {learnSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-xl text-sm font-medium"
              >
                {skill}
                <button
                  onClick={() => setLearnSkills(learnSkills.filter((s) => s !== skill))}
                  className="hover:text-destructive transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a skill you want to learn..."
              value={newLearnSkill}
              onChange={(e) => setNewLearnSkill(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addLearnSkill()}
              className="h-12 rounded-xl"
            />
            <Button onClick={addLearnSkill} variant="accent" className="h-12 rounded-xl px-6">
              <Plus className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
