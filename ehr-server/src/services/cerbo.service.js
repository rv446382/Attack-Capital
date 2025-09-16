// services/cerbo.service.js
const axios = require('axios');

const BASE_URL = process.env.CERBO_BASE_URL;
const USERNAME = process.env.CERBO_USERNAME;
const SECRET_KEY = process.env.CERBO_SECRET_KEY;

async function getPatients() {
    try {
        const res = await axios.get(`${BASE_URL}/patients`, {
            auth: {
                username: USERNAME,
                password: SECRET_KEY
            }
        });
        // Always return array
        return Array.isArray(res.data.data) ? res.data.data : [];
    } catch (err) {
        console.error('Cerbo API error:', err.message);
        return [];
    }
}

module.exports = { getPatients };
