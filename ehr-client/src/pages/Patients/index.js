import { Routes, Route, Navigate } from "react-router-dom";

// Patient Pages
import AddPatient from "./AddEditPatient";
import PatientList from "./PatientList";
import PatientDetails from "./PatientDetails";

export default function PatientRoutes() {
    return (
        <Routes>
            {/* Default route redirects to patient list */}
            <Route path="/" element={<Navigate to="list" replace />} />
            
            {/* Patient Pages */}
            <Route path="list" element={<PatientList />} />
            <Route path="add" element={<AddPatient />} />
            <Route path="details" element={<PatientDetails />} />
        </Routes>
    );
}
