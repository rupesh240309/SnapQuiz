
import {
  LayoutDashboard,
  CloudUpload,
  Files,
  BrainCircuit,
  CalendarClock,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";

export const dashboardNavigation = [
  {
    name: "Overview",
    path: "",
    icon: LayoutDashboard,
  },
  {
    name: "Upload Notes",
    path: "upload",
    icon: CloudUpload,
  },
  {
    name: "My Notes",
    path: "notes",
    icon: Files,
  },
  {
    name: "My Quizzes",
    path: "quizzes",
    icon: BrainCircuit,
  },
  {
    name: "Revision",
    path: "revision",
    icon: CalendarClock,
  },
  {
    name: "Analytics",
    path: "analytics",
    icon: ChartNoAxesCombined,
  },
  {
    name: "Settings",
    path: "settings",
    icon: Settings,
  },
];
