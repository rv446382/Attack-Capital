const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/billing.controller');

router.get('/patient/:patientId', ctrl.getBillingForPatient);
router.post('/', ctrl.createOrUpdateBilling);
router.get('/summary', ctrl.getBillingSummary);
router.get('/patient/:patientId/insurance', ctrl.checkInsuranceEligibility);

module.exports = router;
