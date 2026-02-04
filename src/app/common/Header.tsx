import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { logout } from "../redux/slice/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store/store";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "cart", path: "/dashboard/cart" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  let token = useSelector((store: RootState) => store.user.token)
  let userName = Cookies.get("userName")
  let dispatch = useDispatch()
  console.log(token)
  return (
    <header className="sticky top-0 z-50 bg-white shadow">

      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="text-xl font-bold text-blue-600">
            CodePencil
          </div>

          {/* Desktop / Tablet Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-blue-600 font-medium transition"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden md:block">
            {
              token ?
                <div className="relative group">
                  {/* User Icon */}
                  <div className="flex items-center cursor-pointer">
                    <span className="text-2xl">👤</span>
                  </div>
                  {/* Hover Dropdown */}
                  <div
                    className="absolute right-0 mt-0 w-48 bg-white border rounded-lg shadow-lg opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto" >
                    <div className="px-4 py-3 border-b">
                      <p className="text-sm text-gray-500">Signed in as</p>
                      <p className="font-semibold truncate">{userName}</p>
                    </div>

                    <button onClick={() => dispatch(logout())} className="cursor-pointer   w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition">Logout</button>
                  </div>
                </div>
                :
                <Link to="/auth/login">
                  <button className="cursor-pointer  rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition">
                    Login
                  </button>
                </Link>
            }

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col space-y-2 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="rounded-md px-3 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="mt-2 rounded-md bg-blue-600 px-4 py-2 text-white">
              <Link to={'/auth/login'}>Login</Link>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}





