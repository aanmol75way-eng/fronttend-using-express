import { Menu, LogOut } from "lucide-react";

interface HeaderProps {
    setOpen: (open: boolean) => void;
    onLogout: () => void;
}


export default function AdminHeader({ setOpen, onLogout }: HeaderProps) {
    return (
        <header className="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    className="md:hidden"
                    onClick={() => setOpen(true)}
                >
                    <Menu size={24} />
                </button>

                <h1 className="text-lg font-semibold">Admin Panel</h1>
            </div>

            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600 hidden sm:block">
                    Anmol Yadav
                </span>

                <button
                    onClick={onLogout}
                    className="flex items-center gap-1 text-red-500 hover:text-red-600"
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </header>
    );
}