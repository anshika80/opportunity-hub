import { useContext } from "react";
import { AuthContext } from "../context/authContext.js";

// A shortcut so components can write: const { user } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}