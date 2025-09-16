const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Patient',
        required: true
    },
    ehrAppointmentId: String,
    provider: String,
    startAt: {
        type: Date,
        required: true
    },
    endAt: Date,
    status: {
        type: String,
        default: 'scheduled'
    }, // scheduled, cancelled, completed
    reason: String,
    notes: String
}, { timestamps: true });

module.exports = mongoose.model('Appointment', AppointmentSchema);
