const axios = require("axios");
require("dotenv").config();

// Epic FHIR Base URL (DSTU2 sandbox)
const baseURL = "https://fhir.epic.com/interconnect-fhir-oauth/api/FHIR/DSTU2";

/**
 * Get all patients from Epic FHIR sandbox
 */
async function getEpicPatients() {
    try {
        const res = await axios.get(`${baseURL}/Patient`, {
            auth: {
                username: process.env.EPIC_USERNAME,
                password: process.env.EPIC_PASSWORD
            }
        });
        return res.data;
    } catch (error) {
        console.error("Error fetching Epic patients:", error.message);
        throw error;
    }
}

module.exports = { getEpicPatients };
