import { Outlet } from "react-router-dom";
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function PublicLayout() {
    return (

        <>
            {/* Header at the top */}

            <Header />


            {/* Main content */}
            <Outlet />


            {/* Footer at the bottom */}

            <Footer />

        </>
    );
}
