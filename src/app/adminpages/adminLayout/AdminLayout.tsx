import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import AdminSidebar from "../admincommon/AdminSidebar";
import AdminHeader from "../admincommon/AdminHeader";
export default function AdminLayout() {
    const [open, setOpen] = useState<boolean>(false);
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <AdminSidebar open={open} setOpen={setOpen} />

            <div className="flex flex-col flex-1">
                <AdminHeader setOpen={setOpen} onLogout={logout} />

                <main className="flex-1 p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}