import { Link } from "react-router-dom";
import { useState } from "react";
import Sidebar from "./Sidebar";
import "./Navbar.css";

export default function Navbar() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handlePatientsClick = (e) => {
        e.preventDefault(); // prevent link navigation
        setSidebarOpen(true); // open sidebar only
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">EHR Dashboard</div>

            <div className="nav-links">
                <Link to="/">Dashboard</Link>
                {/* Patients opens sidebar */}
                <a href="#patients" onClick={handlePatientsClick}>Patients</a>
                <Link to="/appointments/list">Appointments</Link>
                <Link to="/clinical/list">Clinical</Link>
                <Link to="/billing/list">Billing</Link>
            </div>

            {/* Sidebar */}
            {sidebarOpen && <Sidebar closeSidebar={() => setSidebarOpen(false)} />}
        </nav>
    );
}
