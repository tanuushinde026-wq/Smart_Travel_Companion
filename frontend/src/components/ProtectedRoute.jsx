import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-screen place-items-center font-script text-3xl text-ocean">Mapping out your perfect days...</div>;
  return user ? children : <Navigate to="/login" replace />;
}
