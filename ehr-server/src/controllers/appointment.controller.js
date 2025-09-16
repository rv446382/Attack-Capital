const Appointment = require('../models/appointment.model');
const Patient = require('../models/patient.model');
const { apiSuccess, apiError } = require('../utils/apiResponse');
const ehrService = require('../services/ehr.service');

// ---------- Create Appointment ----------
exports.createAppointment = async (req, res, next) => {
    try {
        const { patientId, startAt, endAt, provider, reason } = req.body;
        const patient = await Patient.findById(patientId);
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));

        // Overlap check
        const overlap = await Appointment.findOne({
            provider,
            $or: [
                { startAt: { $lt: new Date(endAt), $gte: new Date(startAt) } },
                { endAt: { $gt: new Date(startAt), $lte: new Date(endAt) } },
                { startAt: { $lte: new Date(startAt) }, endAt: { $gte: new Date(endAt) } } // fully contained
            ]
        });
        if (overlap) return res.status(409).json(apiError('Appointment conflict', 409));

        const appt = await Appointment.create({ patient: patient._id, startAt, endAt, provider, reason });

        // Optional EHR sync
        if (process.env.EHR_API_TOKEN) {
            try {
                const ehrAppt = await ehrService.createAppointment({ patient, startAt, endAt, provider, reason });
                if (ehrAppt && ehrAppt.id) {
                    appt.ehrAppointmentId = ehrAppt.id;
                    await appt.save();
                }
            } catch (e) {
                console.warn('EHR appointment create failed', e.message);
            }
        }

        res.status(201).json(apiSuccess(appt));
    } catch (err) {
        next(err);
    }
};

// ---------- Get All Appointments ----------
exports.getAppointments = async (req, res, next) => {
    try {
        const { date, provider, patientId } = req.query;
        const q = {};
        if (date) {
            const d = new Date(date);
            q.startAt = { $gte: d, $lt: new Date(d.getTime() + 24 * 3600 * 1000) };
        }
        if (provider) q.provider = provider;
        if (patientId) q.patient = patientId;

        const list = await Appointment.find(q).populate('patient');
        res.json(apiSuccess(list));
    } catch (err) {
        next(err);
    }
};

// ---------- Get Single Appointment ----------
exports.getAppointment = async (req, res, next) => {
    try {
        const appt = await Appointment.findById(req.params.id).populate('patient');
        if (!appt) return res.status(404).json(apiError('Appointment not found', 404));
        res.json(apiSuccess(appt));
    } catch (err) {
        next(err);
    }
};

// ---------- Update / Reschedule Appointment ----------
exports.updateAppointment = async (req, res, next) => {
    try {
        const { startAt, endAt, provider } = req.body;

        // Overlap check if time or provider changed
        if (startAt || endAt || provider) {
            const apptToUpdate = await Appointment.findById(req.params.id);
            if (!apptToUpdate) return res.status(404).json(apiError('Appointment not found', 404));

            const overlap = await Appointment.findOne({
                _id: { $ne: apptToUpdate._id },
                provider: provider || apptToUpdate.provider,
                $or: [
                    { startAt: { $lt: new Date(endAt || apptToUpdate.endAt), $gte: new Date(startAt || apptToUpdate.startAt) } },
                    { endAt: { $gt: new Date(startAt || apptToUpdate.startAt), $lte: new Date(endAt || apptToUpdate.endAt) } },
                    { startAt: { $lte: new Date(startAt || apptToUpdate.startAt) }, endAt: { $gte: new Date(endAt || apptToUpdate.endAt) } }
                ]
            });
            if (overlap) return res.status(409).json(apiError('Appointment conflict', 409));
        }

        const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!appt) return res.status(404).json(apiError('Appointment not found', 404));

        res.json(apiSuccess(appt));
    } catch (err) {
        next(err);
    }
};

// ---------- Cancel Appointment ----------
exports.cancelAppointment = async (req, res, next) => {
    try {
        const appt = await Appointment.findById(req.params.id);
        if (!appt) return res.status(404).json(apiError('Appointment not found', 404));
        appt.status = 'cancelled';
        await appt.save();
        res.json(apiSuccess(appt));
    } catch (err) {
        next(err);
    }
};

// ---------- Check Provider Availability ----------
exports.checkProviderAvailability = async (req, res, next) => {
    try {
        const { provider, date } = req.query;
        if (!provider || !date) return res.status(400).json(apiError('Provider and date are required'));

        const d = new Date(date);
        const appts = await Appointment.find({
            provider,
            startAt: { $gte: d, $lt: new Date(d.getTime() + 24 * 3600 * 1000) }
        });

        // Return time slots that are already booked
        res.json(apiSuccess(appts.map(a => ({ startAt: a.startAt, endAt: a.endAt, status: a.status }))));
    } catch (err) {
        next(err);
    }
};
