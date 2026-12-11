
import { Navigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Wait for session initialization
  if (loading) {
    return (
      <div className="min-h-screen bg-background
      flex flex-col items-center justify-center gap-4">

        <LoaderCircle
          size={36}
          className="text-primary motion-safe:animate-spin"
        />

        <p className="text-muted">
          Verifying your session...
        </p>

      </div>
    );
  }

  // Redirect unauthenticated users
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users
  return children;
}
