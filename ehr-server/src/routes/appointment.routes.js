const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/appointment.controller');

router.post('/', ctrl.createAppointment);
router.get('/', ctrl.getAppointments);
router.get('/:id', ctrl.getAppointment);
router.put('/:id', ctrl.updateAppointment);
router.post('/:id/cancel', ctrl.cancelAppointment);
router.get('/availability', ctrl.checkProviderAvailability);

module.exports = router;
