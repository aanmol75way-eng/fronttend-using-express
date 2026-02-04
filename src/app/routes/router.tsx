import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layout/PublicLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import AuthRoute from "./AuthRoute";
import Login from "../common/Login";
import Register from "../common/Register";
import ProtectRoutes from "./ProtectRoutes";
import Cart from "../pages/Cart";
import Dashboard from "../pages/Dashboard";
import DashboardLayout from "../layout/DashboardLayout";
import ApplicationForm from "../pages/ApplicationForm";
import VerifyEmail from "../common/VerifyEmail";


export const router = createBrowserRouter([
  // 🌍 PUBLIC ROUTES
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "verify-email/:token", element: <VerifyEmail /> },
    ],
  },

  {
    path: "/auth",
    element: <AuthRoute />,
    children: [
      {
        children: [
          { path: "login", element: <Login /> },
          { path: "register", element: <Register /> },
        ],
      },
    ],
  },

  {
    element: <ProtectRoutes />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "cart", element: <Cart /> },
          { path: "application/:id", element: <ApplicationForm /> },
        ],
      },
    ],
  },
]);
