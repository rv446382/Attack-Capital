const axios = require('axios');

const base = process.env.EHR_API_BASE || '';
const token = process.env.EHR_API_TOKEN || '';

const client = axios.create({
    baseURL: base,
    headers: {
        Authorization: token ? `Bearer ${token}` : undefined,
        'Content-Type': 'application/json'
    },
    timeout: 10000
});

module.exports = {
    searchPatient: async (q) => {
        // Example stub - change per actual EHR endpoints
        const res = await client.get('/patients', { params: { search: q } });
        return res.data;
    },

    createPatient: async (patient) => {
        // Adjust body shape per EHR
        const res = await client.post('/patients', patient);
        return res.data;
    },

    createAppointment: async ({ patient, startAt, endAt, provider, reason }) => {
        const body = {
            patient_id: patient.ehrId || patient._id,
            start_time: startAt,
            end_time: endAt,
            provider,
            reason
        };
        const res = await client.post('/appointments', body);
        return res.data;
    }
};
