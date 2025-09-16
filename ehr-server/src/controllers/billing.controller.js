const Billing = require('../models/billing.model');
const Patient = require('../models/patient.model');
const { apiSuccess, apiError } = require('../utils/apiResponse');

// Get billing info for a single patient
exports.getBillingForPatient = async (req, res, next) => {
    try {
        const { patientId } = req.params;
        const billing = await Billing.findOne({ patient: patientId });
        if (!billing) return res.status(404).json(apiError('Billing not found', 404));
        res.json(apiSuccess(billing));
    } catch (err) {
        next(err);
    }
};

// Create or update billing record
exports.createOrUpdateBilling = async (req, res, next) => {
    try {
        const { patientId, insurance, transaction } = req.body;
        const patient = await Patient.findById(patientId);
        if (!patient) return res.status(404).json(apiError('Patient not found', 404));

        let billing = await Billing.findOne({ patient: patientId });
        if (!billing) billing = new Billing({ patient: patientId });

        if (insurance) billing.insurance = insurance;

        if (transaction) {
            billing.transactions = billing.transactions || [];
            billing.transactions.push(transaction);
            billing.balance = (billing.balance || 0) + (transaction.amount || 0);
        }

        await billing.save();
        res.json(apiSuccess(billing));
    } catch (err) {
        next(err);
    }
};

// Get summary / analytics for all billing records
exports.getBillingSummary = async (req, res, next) => {
    try {
        const allBillings = await Billing.find().populate('patient', 'firstName lastName');
        const totalRevenue = allBillings.reduce((sum, b) => sum + (b.balance || 0), 0);
        const totalPatients = allBillings.length;

        res.json(apiSuccess({ totalRevenue, totalPatients, data: allBillings }));
    } catch (err) {
        next(err);
    }
};

// Check insurance eligibility for a patient
exports.checkInsuranceEligibility = async (req, res, next) => {
    try {
        const { patientId } = req.params;
        const billing = await Billing.findOne({ patient: patientId });
        console.log(billing, "check for insuarance");

        if (!billing || !billing.insurance) {
            // Agar billing ya insurance missing ho to eligible false return kare
            return res.json(apiSuccess({ patientId, eligible: false }));
        }

        // ✅ Correct logic: agar policyStatus exactly 'active' hai to eligible true
        const eligible = billing.insurance?.policyStatus?.toLowerCase() === 'active';

        console.log("active insurance check ", eligible);

        res.json(apiSuccess({ patientId, eligible }));
    } catch (err) {
        next(err);
    }
};

