import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPatientById } from "../../api/patientApi";  // api folder se call
import "./PatientDetails.css";

const PatientDetails = () => {
    const { id } = useParams();
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPatient = async () => {
            try {
                setLoading(true);
                const response = await getPatientById(id);
                setPatient(response.data); // API ka structure ke hisaab se adjust karo
                setError("");
            } catch (err) {
                console.error("Error fetching patient details:", err);
                setError("Failed to fetch patient details");
            } finally {
                setLoading(false);
            }
        };

        fetchPatient();
    }, [id]);

    if (loading) return <p className="loading">Loading patient details...</p>;
    if (error) return <p className="error">{error}</p>;
    if (!patient) return <p className="error">No patient found with ID: {id}</p>;

    return (
        <div className="patient-details">
            <h2>Patient Details</h2>
            <div className="detail-card">
                <p><strong>ID:</strong> {patient._id}</p>
                <p><strong>Name:</strong> {patient.firstName} {patient.lastName}</p>
                <p><strong>DOB:</strong> {patient.dob ? new Date(patient.dob).toLocaleDateString() : "-"}</p>
                <p><strong>Gender:</strong> {patient.gender}</p>
                <p><strong>Email:</strong> {patient.contact?.email || "-"}</p>
                <p><strong>Phone:</strong> {patient.contact?.phone || "-"}</p>
                <p><strong>Address:</strong> {patient.address || "-"}</p>
            </div>
        </div>
    );
};

export default PatientDetails;
