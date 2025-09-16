import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className="dashboard">
            <h1>Welcome to EHR Dashboard</h1>

            <div className="dashboard-cards">
                <div className="card" onClick={() => navigate("/patients")}>
                    <h2>Patients</h2>
                    <p>View and manage patient records</p>
                </div>
                <div className="card" onClick={() => navigate("/appointments")}>
                    <h2>Appointments</h2>
                    <p>Check and schedule appointments</p>
                </div>
                <div className="card" onClick={() => navigate("/clinical-notes")}>
                    <h2>Clinical Notes</h2>
                    <p>Manage clinical documentation</p>
                </div>
                <div className="card" onClick={() => navigate("/billing")}>
                    <h2>Billing</h2>
                    <p>Track invoices and insurance</p>
                </div>
            </div>
        </div>
    );
}
