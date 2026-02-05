import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { type RootState } from "../redux/store/store";
import { type ReactNode } from "react";

export default function ProtectRoutes({ children }: { children?: ReactNode }) {
  const token = useSelector((state: RootState) => state.user.token);

  if (!token) {
    return <Navigate to="auth/clientlogin" replace />;
  }

  // Render children when used as a wrapper, or Outlet when used as a route parent
  return children ? <>{children}</> : <Outlet />;
}  
