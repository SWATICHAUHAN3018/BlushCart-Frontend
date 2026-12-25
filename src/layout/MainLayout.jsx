import { Outlet } from "react-router-dom";
import AnnouncementBar from "../components/AnnouncementBar.jsx";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer";

const MainLayout = () => (
    <>
        <AnnouncementBar />
        <Navbar />
        <Outlet />
        <Footer />
    </>
);

export default MainLayout;