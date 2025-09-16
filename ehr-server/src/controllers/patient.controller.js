const Patient = require('../models/patient.model');
const { apiSuccess, apiError } = require('../utils/apiResponse');
const cerboService = require('../services/cerbo.service');

// ---------- Local CRUD ----------

exports.createPatient = async (req, res, next) => {
    try {
        const patient = await Patient.create(req.body);
        res.status(201).json(apiSuccess(patient));
    } catch (err) {
        next(err);
    }
};

exports.getPatient = async (req, res, next) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));
        res.json(apiSuccess(patient));
    } catch (err) {
        next(err);
    }
};

exports.searchPatients = async (req, res, next) => {
    try {
        const { q, page = 1, limit = 20 } = req.query;
        const filter = q
            ? {
                $or: [
                    { firstName: new RegExp(q, 'i') },
                    { lastName: new RegExp(q, 'i') },
                    { 'contact.phone': new RegExp(q, 'i') },
                    { ehrId: new RegExp(q, 'i') }
                ]
            }
            : {};
        const patients = await Patient.find(filter)
            .skip((page - 1) * limit)
            .limit(Number(limit));
        res.json(apiSuccess({ data: patients, page: Number(page) }));
    } catch (err) {
        next(err);
    }
};

exports.updatePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));
        res.json(apiSuccess(patient));
    } catch (err) {
        next(err);
    }
};

exports.deletePatient = async (req, res, next) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));
        res.json(apiSuccess({ message: 'Deleted' }));
    } catch (err) {
        next(err);
    }
};

// ---------- Cerbo Sync ----------

exports.syncCerboPatients = async (req, res, next) => {
    try {
        const cerboPatients = await cerboService.getPatients();

        if (!cerboPatients.length) {
            return res.status(200).json(apiSuccess({ message: 'No patients to sync', data: [] }));
        }

        const savedPatients = [];

        for (const p of cerboPatients) {
            const patient = new Patient({
                ehrId: p.id,
                firstName: p.firstName,
                lastName: p.lastName,
                dob: p.dob,
                gender: p.gender,
                contact: {
                    email: p.email || '',
                    phone: p.phone || '',
                    address: p.address || ''
                },
                allergies: p.allergies || [],
                medicalHistory: p.medicalHistory || [],
                medications: p.medications || [],
                immunizations: p.immunizations || []
            });
            savedPatients.push(await patient.save());
        }

        res.json(apiSuccess(savedPatients));
    } catch (err) {
        next(err);
    }
};

