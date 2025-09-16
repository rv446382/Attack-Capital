const express = require('express');
const router = express.Router();

const patientRoutes = require('./patient.routes');
const appointmentRoutes = require('./appointment.routes');
const clinicalRoutes = require('./clinical.routes');
const billingRoutes = require('./billing.routes');

router.use('/patients', patientRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/clinical', clinicalRoutes);
router.use('/billing', billingRoutes);

module.exports = router;
