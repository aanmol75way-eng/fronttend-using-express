import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../redux/store/store";
import { type ReactNode } from "react";

export default function AuthRoute({ children }: { children?: ReactNode }) {
  const token = useSelector((state: RootState) => state.user.token);

  // If user is authenticated, redirect them away from auth pages (login/register)
  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  // Render children when used as a wrapper, or Outlet when used as a route parent
  return children ? <>{children}</> : <Outlet />;
}  
