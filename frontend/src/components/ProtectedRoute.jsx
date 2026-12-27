import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();

  // Logged in: show the nested pages. Not logged in: go to the login page.
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;