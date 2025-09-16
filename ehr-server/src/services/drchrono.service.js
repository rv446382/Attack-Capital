const axios = require("axios");
require("dotenv").config();

let accessToken = null;
let tokenExpiry = null;

// Function to generate access token dynamically
async function getAccessToken() {
  const now = Date.now();

  // If token exists and not expired, return it
  if (accessToken && tokenExpiry && now < tokenExpiry) {
    return accessToken;
  }

  // DrChrono expects `application/x-www-form-urlencoded`
  const params = new URLSearchParams();
  params.append("grant_type", "client_credentials");
  params.append("client_id", process.env.DRCHRONO_CLIENT_ID);
  params.append("client_secret", process.env.DRCHRONO_CLIENT_SECRET);

  const res = await axios.post("https://drchrono.com/o/token/", params, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });

  accessToken = res.data.access_token;
  tokenExpiry = now + res.data.expires_in * 1000; // expiry in milliseconds
  return accessToken;
}

// Function to fetch patients from DrChrono
async function getPatients() {
  const token = await getAccessToken();
  const res = await axios.get("https://drchrono.com/api/patients", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

module.exports = { getPatients };
