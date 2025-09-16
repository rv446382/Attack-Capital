const Clinical = require('../models/clinical.model');
const Patient = require('../models/patient.model');
const { apiSuccess, apiError } = require('../utils/apiResponse');

// Add clinical note for a patient
exports.addClinicalNote = async (req, res, next) => {
    try {
        const { patientId, notes } = req.body;
        const patient = await Patient.findById(patientId);
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));

        const rec = await Clinical.create({ patient: patient._id, notes });
        res.status(201).json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};

// Update vitals for a clinical record
exports.updateVitals = async (req, res, next) => {
    try {
        const { id } = req.params; // clinical record id
        const { vitals } = req.body;
        const rec = await Clinical.findByIdAndUpdate(id, { vitals }, { new: true });
        if (!rec) return res.status(404).json(apiError('Record not found', 404));
        res.json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};

// Get all clinical records for a patient
exports.getClinicalByPatient = async (req, res, next) => {
    try {
        const { patientId } = req.params;
        const recs = await Clinical.find({ patient: patientId });
        res.json(apiSuccess(recs));
    } catch (err) {
        next(err);
    }
};

// Add lab result to a clinical record
exports.addLabResult = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { testName, result, units, date } = req.body;
        const rec = await Clinical.findById(id);
        if (!rec) return res.status(404).json(apiError('Record not found', 404));

        rec.labResults.push({ testName, result, units, date });
        await rec.save();
        res.json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};

// Add diagnosis to a clinical record
exports.addDiagnosis = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { code, description } = req.body;
        const rec = await Clinical.findById(id);
        if (!rec) return res.status(404).json(apiError('Record not found', 404));

        rec.diagnoses.push({ code, description });
        await rec.save();
        res.json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};

// Add procedure to a clinical record
exports.addProcedure = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { code, description } = req.body;
        const rec = await Clinical.findById(id);
        if (!rec) return res.status(404).json(apiError('Record not found', 404));

        rec.procedures.push({ code, description });
        await rec.save();
        res.json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};

// Optional: Get single clinical record by ID
exports.getClinicalRecord = async (req, res, next) => {
    try {
        const rec = await Clinical.findById(req.params.id).populate('patient');
        if (!rec) return res.status(404).json(apiError('Record not found', 404));
        res.json(apiSuccess(rec));
    } catch (err) {
        next(err);
    }
};
