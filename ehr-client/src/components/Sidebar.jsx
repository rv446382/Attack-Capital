import { Link } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ closeSidebar }) {
    return (
        <div className="sidebar">
            <button className="close-btn" onClick={closeSidebar}>
                X
            </button>
            <ul>
                <li>
                    <Link to="/patients/add" onClick={closeSidebar}>
                        Add Patient
                    </Link>
                </li>
                <li>
                    <Link to="/patients/list" onClick={closeSidebar}>
                        Patient List
                    </Link>
                </li>

                <li>
                    <Link to="/patients/details" onClick={closeSidebar}>
                        Patient Details
                    </Link>
                </li>
            </ul>
        </div>
    );
}
