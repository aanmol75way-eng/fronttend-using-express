import { NavLink } from "react-router-dom";
import { X, LayoutDashboard, Package, Users, Settings } from "lucide-react";

interface SidebarProps {
    open: boolean;
    setOpen: (open: boolean) => void;
}

export default function AdminSidebar({ open, setOpen }: SidebarProps) {
    const menu = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
        { name: "Products", path: "/products", icon: Package },
        { name: "Users", path: "/users", icon: Users },
        { name: "Settings", path: "/settings", icon: Settings },
    ];

    return (
        <>
            <aside
                className={` z-40 h-full w-64 bg-slate-900 text-white transition-transform md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex items-center justify-between px-4 py-4 border-b border-slate-700">
                    <h2 className="text-xl font-bold">MyPanel</h2>

                    <button
                        type="button"
                        className="md:hidden"
                        onClick={() => setOpen(false)}
                    >
                        <X size={22} />
                    </button>
                </div>

                <nav className="p-4 space-y-2">
                    {menu.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            end={item.end}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-xl transition ${isActive ? "bg-slate-700" : "hover:bg-slate-800"
                                }`
                            }
                        >
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}
        </>
    );
}