import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // 1. If still checking, show nothing (or a loader)
  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  // 2. If no user, force redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. If user exists, show page
  return children;
}