import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { logout } from "../redux/slice/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store/store";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Cart", path: "/dashboard/cart" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const token = useSelector((store: RootState) => store.user.token);
  const userName = Cookies.get("userName");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  /* Close dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLoginOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="text-xl font-bold text-blue-600">
            Fix-Bug Services
          </div>

          {/* Desktop Nav */}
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

          {/* Right Side */}
          <div className="hidden md:block">
            {token ? (
              /* User Dropdown */
              <div className="relative group">
                <button className="text-2xl" >👤</button>

                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg">
                  <div className="px-4 py-3 border-b">
                    <p className="text-sm text-gray-500">Signed in as</p>
                    <p className="font-semibold truncate">{userName}</p>
                  </div>

                  <button
                    onClick={() => dispatch(logout())}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              /* Login Dropdown (onClick) */
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setLoginOpen((prev) => !prev)}
                  className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
                >
                  Login
                </button>

                {loginOpen && (
                  <div className="absolute right-0  w-44 bg-white border rounded-lg shadow-lg">
                    <button
                      onClick={() => {
                        navigate("auth/clientlogin");
                        setLoginOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      Client Login
                    </button>

                    <button
                      onClick={() => {
                        setLoginOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      <Link to={`auth/adminlogin`}   > Admin Login</Link>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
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
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 hover:bg-gray-100"
              >
                {link.name}
              </Link>
            ))}

            {!token && (
              <>
                <button
                  onClick={() => navigate("clientlogin")}
                  className="rounded-md bg-blue-600 px-4 py-2 text-white"
                >
                  Client Login
                </button>

                <button
                  onClick={() => navigate("adminlogin")}
                  className="rounded-md bg-gray-100 px-4 py-2"
                >
                  Admin Login
                </button>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
