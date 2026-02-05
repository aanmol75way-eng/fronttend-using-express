import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../layout/PublicLayout";
import Home from "../pages/Home";
import AuthRoute from "./AuthRoute";
import Login from "../common/Login";
import Register from "../common/Register";
import Cart from "../pages/Cart";
import Dashboard from "../pages/Dashboard";
import DashboardLayout from "../layout/DashboardLayout";
import ApplicationForm from "../pages/ApplicationForm";
import VerifyEmail from "../common/VerifyEmail";
import AdminLayout from "../adminpages/adminLayout/AdminLayout";
import AdminLogin from "../adminpages/admincommon/AdminLogin";
import ProtectRoutes from "./ProtectRoutes";

export const router = createBrowserRouter([

  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "verify-email/:token", element: <VerifyEmail /> },
    ],
  },

  {
    path: "/auth",
    element: <AuthRoute />,
    children: [
      {
        children: [
          { path: "clientlogin", element: <Login /> },
          { path: "adminlogin", element: <AdminLogin /> },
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
        element: <PublicLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "cart", element: <Cart /> },
          { path: "application/:id", element: <ApplicationForm /> },
        ],
      },
    ],
  },


]);
