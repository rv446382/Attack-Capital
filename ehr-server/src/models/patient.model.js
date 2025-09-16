const mongoose = require('mongoose');

const ContactSchema = new mongoose.Schema({
    phone: String,
    email: String,
    address: String
}, { _id: false });

const AllergySchema = new mongoose.Schema({
    name: String,
    reaction: String,
    severity: String
}, { _id: false });

const PatientSchema = new mongoose.Schema({
    ehrId: { type: String, index: true }, // external id from EHR if any
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dob: Date,
    gender: String,
    contact: ContactSchema,
    allergies: [AllergySchema],
    medicalHistory: [String],
    medications: [String],
    immunizations: [String]
}, { timestamps: true });

module.exports = mongoose.model('Patient', PatientSchema);
