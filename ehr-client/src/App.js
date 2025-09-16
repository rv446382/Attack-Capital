import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// Patient Routes
import PatientRoutes from "./pages/Patients";
import PatientDetails from "./pages/Patients/PatientDetails";

// Appointment Pages
import AppointmentList from "./pages/Appointments/AppointmentList";
import BookAppointment from "./pages/Appointments/BookAppointment";
import AppointmentDetails from "./pages/Appointments/AppointmentDetails";

// Clinical Pages
import ClinicalList from "./pages/Clinical/ClinicalList";
import AddClinicalNote from "./pages/Clinical/AddClinicalNote";
import ClinicalDetails from "./pages/Clinical/ClinicalDetails";

// Billing Pages
import BillingList from "./pages/Billing/BillingList";
import BillingDetails from "./pages/Billing/BillingDetails";
import InsuranceCheck from "./pages/Billing/InsuranceCheck";

// Dashboard
import Dashboard from "./pages/Dashboard/Dashboard";
import Analytics from "./pages/Dashboard/Analytics";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Default route is Dashboard */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/analytics" element={<Analytics />} />

        {/* Patients */}
        <Route path="/patients/*" element={<PatientRoutes />} />
        <Route path="/patients/:id" element={<PatientDetails />} /> {/* ✅ new route */}

        {/* Appointments */}
        <Route path="/appointments/list" element={<AppointmentList />} />
        <Route path="/appointments/book" element={<BookAppointment />} />
        <Route path="/appointments/details" element={<AppointmentDetails />} />

        {/* Clinical */}
        <Route path="/clinical/list" element={<ClinicalList />} />
        <Route path="/clinical/add" element={<AddClinicalNote />} />
        <Route path="/clinical/details" element={<ClinicalDetails />} />

        {/* Billing */}
        <Route path="/billing/list" element={<BillingList />} />
        <Route path="/billing/details" element={<BillingDetails />} />
        <Route path="/billing/insurance" element={<InsuranceCheck />} />

        {/* Fallback to dashboard for unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
