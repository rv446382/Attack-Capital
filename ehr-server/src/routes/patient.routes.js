// routes/patient.routes.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');

// Controllers
const controller = require('../controllers/patient.controller');

// External EHR Services
const drchronoService = require('../services/drchrono.service');
const epicService = require('../services/epic.service');
const cerboService = require('../services/cerbo.service');
const modmedService = require('../services/modmed.service');

// ---------- Local CRUD ----------

// Create patient
router.post(
  '/',
  [
    body('firstName').notEmpty().withMessage('First name is required'),
    body('lastName').notEmpty().withMessage('Last name is required')
  ],
  controller.createPatient
);

// Get all local patients
router.get('/', controller.searchPatients);

// Get single local patient
router.get('/:id', controller.getPatient);

// Update local patient
router.put('/:id', controller.updatePatient);

// Delete local patient
router.delete('/:id', controller.deletePatient);

// ---------- External EHR APIs ----------

// DrChrono patients
router.get('/external/drchrono', async (req, res) => {
  try {
    const patients = await drchronoService.getPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Epic FHIR patients
router.get('/external/epic', async (req, res) => {
  try {
    const patients = await epicService.getEpicPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cerbo patients (fetch only)
router.get('/external/cerbo', async (req, res) => {
  try {
    const patients = await cerboService.getPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cerbo sync to local DB
router.get('/external/cerbo/sync', controller.syncCerboPatients);
router.post('/sync/cerbo', controller.syncCerboPatients); // optional

// ModMed patients (fetch only)
router.get('/external/modmed', async (req, res) => {
  try {
    const patients = await modmedService.getPatients();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
