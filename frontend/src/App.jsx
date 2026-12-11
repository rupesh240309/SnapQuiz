
import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Route Protection
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";

// Dashboard Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Dashboard Pages
import Overview from "./pages/dashboard/Overview";
import UploadNotes from "./pages/dashboard/UploadNotes";
import MyNotes from "./pages/dashboard/MyNotes";
import MyQuizzes from "./pages/dashboard/MyQuizzes";
import QuizAttempt from "./pages/dashboard/QuizAttempt";
import Revision from "./pages/dashboard/Revision";
import Analytics from "./pages/dashboard/Analytics";
import Settings from "./pages/dashboard/Settings";

export default function App() {
  return (
    <Routes>

      {/* Public Routes */}

      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      {/* Protected Dashboard */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route index element={<Overview />} />

        <Route path="upload" element={<UploadNotes />} />

        <Route path="notes" element={<MyNotes />} />

        <Route path="quizzes" element={<MyQuizzes />} />

        <Route
          path="quizzes/:quizId"
          element={<QuizAttempt />}
        />

        <Route path="revision" element={<Revision />} />

        <Route path="analytics" element={<Analytics />} />

        <Route path="settings" element={<Settings />} />

        <Route path="*" element={<NotFound />} />

      </Route>

      {/* 404 Page */}

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}
