const axios = require('axios');
require('dotenv').config();

const BASE_URL = process.env.MODMED_BASE_URL;
const API_KEY = process.env.MODMED_API_KEY;
const FIRM_PREFIX = process.env.MODMED_FIRM_PREFIX;

async function getPatients() {
    const res = await axios.get(`${BASE_URL}/${FIRM_PREFIX}/patients`, {
        headers: { 'Authorization': `Bearer ${API_KEY}` }
    });
    return res.data;
}

module.exports = { getPatients };
