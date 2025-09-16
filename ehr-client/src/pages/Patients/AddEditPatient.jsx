import React, { useState } from 'react';
import { createPatient } from '../../api/patientApi';
import './AddEditPatient.css';

const AddPatient = ({ onCancel, onSuccess }) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [patient, setPatient] = useState({
        firstName: '',
        lastName: '',
        dob: '',
        gender: '',
        contact: {
            phone: '',
            email: '',
            address: ''
        },
        allergies: [{ name: '', reaction: '', severity: '' }],
        medicalHistory: [''],
        medications: [''],
        immunizations: ['']
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setPatient(prev => ({
                ...prev,
                [parent]: {
                    ...prev[parent],
                    [child]: value
                }
            }));
        } else {
            setPatient(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleArrayChange = (index, field, value) => {
        const newArray = [...patient[field]];
        newArray[index] = value;
        setPatient(prev => ({ ...prev, [field]: newArray }));
    };

    const handleAllergyChange = (index, field, value) => {
        const newAllergies = [...patient.allergies];
        newAllergies[index][field] = value;
        setPatient(prev => ({ ...prev, allergies: newAllergies }));
    };

    const addAllergy = () => {
        setPatient(prev => ({
            ...prev,
            allergies: [...prev.allergies, { name: '', reaction: '', severity: '' }]
        }));
    };

    const removeAllergy = (index) => {
        setPatient(prev => ({
            ...prev,
            allergies: prev.allergies.filter((_, i) => i !== index)
        }));
    };

    const addItem = (field) => {
        setPatient(prev => ({
            ...prev,
            [field]: [...prev[field], '']
        }));
    };

    const removeItem = (field, index) => {
        setPatient(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            // Use the createPatient function from the API
            const response = await createPatient(patient);
            console.log("Patient created successfully:", response);

            setSuccess('Patient created successfully!');

            // Reset form after successful creation
            setPatient({
                firstName: '',
                lastName: '',
                dob: '',
                gender: '',
                contact: {
                    phone: '',
                    email: '',
                    address: ''
                },
                allergies: [{ name: '', reaction: '', severity: '' }],
                medicalHistory: [''],
                medications: [''],
                immunizations: ['']
            });

            if (onSuccess) onSuccess(response.data);
        } catch (err) {
            console.error('Error creating patient:', err);
            setError(err.response?.data?.message || 'Failed to create patient');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="patient-form-container">
            <h2>Add New Patient</h2>

            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}

            <form onSubmit={handleSubmit} className="patient-form">
                <div className="form-section">
                    <h3>Personal Information</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>First Name *</label>
                            <input
                                type="text"
                                name="firstName"
                                value={patient.firstName}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Last Name *</label>
                            <input
                                type="text"
                                name="lastName"
                                value={patient.lastName}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Date of Birth *</label>
                            <input
                                type="date"
                                name="dob"
                                value={patient.dob}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Gender *</label>
                            <select
                                name="gender"
                                value={patient.gender}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="unknown">Prefer not to say</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="form-section">
                    <h3>Contact Information</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone Number *</label>
                            <input
                                type="tel"
                                name="contact.phone"
                                value={patient.contact.phone}
                                onChange={handleChange}
                                required
                                disabled={loading}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="contact.email"
                                value={patient.contact.email}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Address</label>
                        <input
                            type="text"
                            name="contact.address"
                            value={patient.contact.address}
                            onChange={handleChange}
                            placeholder="Street, City, State, ZIP"
                            disabled={loading}
                        />
                    </div>
                </div>

                <div className="form-section">
                    <h3>Allergies</h3>
                    {patient.allergies.map((allergy, index) => (
                        <div key={index} className="allergy-item">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Allergy Name</label>
                                    <input
                                        type="text"
                                        value={allergy.name}
                                        onChange={(e) => handleAllergyChange(index, 'name', e.target.value)}
                                        placeholder="e.g., Penicillin"
                                        disabled={loading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Reaction</label>
                                    <input
                                        type="text"
                                        value={allergy.reaction}
                                        onChange={(e) => handleAllergyChange(index, 'reaction', e.target.value)}
                                        placeholder="e.g., Rash"
                                        disabled={loading}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Severity</label>
                                    <select
                                        value={allergy.severity}
                                        onChange={(e) => handleAllergyChange(index, 'severity', e.target.value)}
                                        disabled={loading}
                                    >
                                        <option value="">Select Severity</option>
                                        <option value="mild">Mild</option>
                                        <option value="moderate">Moderate</option>
                                        <option value="severe">Severe</option>
                                    </select>
                                </div>
                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeAllergy(index)}
                                    disabled={patient.allergies.length === 1 || loading}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="add-btn"
                        onClick={addAllergy}
                        disabled={loading}
                    >
                        + Add Allergy
                    </button>
                </div>

                <div className="form-section">
                    <h3>Medical History</h3>
                    {patient.medicalHistory.map((item, index) => (
                        <div key={index} className="array-item">
                            <div className="form-row">
                                <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => handleArrayChange(index, 'medicalHistory', e.target.value)}
                                    placeholder="e.g., Hypertension, Diabetes, etc."
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeItem('medicalHistory', index)}
                                    disabled={patient.medicalHistory.length === 1 || loading}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="add-btn"
                        onClick={() => addItem('medicalHistory')}
                        disabled={loading}
                    >
                        + Add Medical Condition
                    </button>
                </div>

                <div className="form-section">
                    <h3>Medications</h3>
                    {patient.medications.map((item, index) => (
                        <div key={index} className="array-item">
                            <div className="form-row">
                                <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => handleArrayChange(index, 'medications', e.target.value)}
                                    placeholder="e.g., Lisinopril 10mg daily"
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeItem('medications', index)}
                                    disabled={patient.medications.length === 1 || loading}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="add-btn"
                        onClick={() => addItem('medications')}
                        disabled={loading}
                    >
                        + Add Medication
                    </button>
                </div>

                <div className="form-section">
                    <h3>Immunizations</h3>
                    {patient.immunizations.map((item, index) => (
                        <div key={index} className="array-item">
                            <div className="form-row">
                                <input
                                    type="text"
                                    value={item}
                                    onChange={(e) => handleArrayChange(index, 'immunizations', e.target.value)}
                                    placeholder="e.g., Influenza vaccine (2023)"
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    className="remove-btn"
                                    onClick={() => removeItem('immunizations', index)}
                                    disabled={patient.immunizations.length === 1 || loading}
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="add-btn"
                        onClick={() => addItem('immunizations')}
                        disabled={loading}
                    >
                        + Add Immunization
                    </button>
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="submit-btn"
                        disabled={loading}
                    >
                        {loading ? 'Creating...' : 'Create Patient'}
                    </button>
                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddPatient;