import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function DashboardLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Header at the top */}
      
        <Header />
      

      {/* Main content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer at the bottom */}
      
        <Footer />
    </div>
  );
}
