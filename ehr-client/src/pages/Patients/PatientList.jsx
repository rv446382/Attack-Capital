import React, { useEffect, useState } from 'react';
import { getPatients } from '../../api/patientApi';
import './PatientList.css';

const PatientList = () => {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPatients = async () => {
            try {
                setLoading(true);
                const response = await getPatients();
                console.log(response, "data for patient");

                // ✅ nested data extraction
                const patientsArray = response?.data?.data || [];
                console.log("pateint arry", patientsArray)

                setPatients(patientsArray);
                setError('');
            } catch (err) {
                setError('Failed to fetch patients');
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);


    if (loading) return <div className="loading">Loading patients...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="patient-list-container">
            <h2>Patient List</h2>
            <table className="patient-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>DOB</th>
                        <th>Gender</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.length === 0 && (
                        <tr>
                            <td colSpan="7" style={{ textAlign: 'center' }}>
                                No patients found
                            </td>
                        </tr>
                    )}
                    {patients.map((patient) => (
                        <tr key={patient._id}>
                            <td>{patient.firstName} {patient.lastName}</td>
                            <td>{patient.dob ? new Date(patient.dob).toLocaleDateString() : '-'}</td>
                            <td>{patient.gender || '-'}</td>
                            <td>{patient.contact?.phone || '-'}</td>
                            <td>{patient.contact?.email || '-'}</td>
                            <td>
                                <button className="view-btn">View</button>
                                <button className="edit-btn">Edit</button>
                                <button className="delete-btn">Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PatientList;
