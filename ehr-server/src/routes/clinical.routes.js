const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/clinical.controller');

router.post('/', ctrl.addClinicalNote);
router.put('/:id/vitals', ctrl.updateVitals);
router.get('/patient/:patientId', ctrl.getClinicalByPatient);
router.post('/:id/lab', ctrl.addLabResult);
router.post('/:id/diagnosis', ctrl.addDiagnosis);
router.post('/:id/procedure', ctrl.addProcedure);
router.get("/:id", ctrl.getClinicalRecord);

module.exports = router;
