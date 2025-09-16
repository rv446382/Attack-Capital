const mongoose = require('mongoose');

const ClinicalSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    notes: String,
    vitals: {
        bp: { systolic: Number, diastolic: Number },
        hr: Number,
        rr: Number,
        temp: Number,
        weight: Number
    },
    labResults: [
        {
            testName: String,
            result: String,
            units: String,
            date: Date
        }
    ],
    diagnoses: [
        {
            code: String,
            description: String
        }
    ],
    procedures: [
        {
            code: String,
            description: String
        }
    ]
}, { timestamps: true });

module.exports = mongoose.model('Clinical', ClinicalSchema);
