
import {
  Files,
  BrainCircuit,
  Target,
  Flame,
} from "lucide-react";

export const dashboardStats = [
  {
    id: 1,
    title: "Total Notes",
    value: 12,
    suffix: "",
    description: "+3 this week",
    icon: Files,
  },
  {
    id: 2,
    title: "Quizzes Completed",
    value: 28,
    suffix: "",
    description: "+5 this week",
    icon: BrainCircuit,
  },
  {
    id: 3,
    title: "Average Score",
    value: 86,
    suffix: "%",
    description: "+8 percentage points",
    icon: Target,
  },
  {
    id: 4,
    title: "Study Streak",
    value: 7,
    suffix: " days",
    description: "Keep learning consistently",
    icon: Flame,
  },
];
