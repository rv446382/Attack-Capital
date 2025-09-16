import axios from "axios";

const API_BASE = "http://localhost:4000/api/patients"; // change to your backend URL

export const getPatients = async () => {
    try {
        const res = await axios.get(API_BASE);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getPatientById = async (id) => {
    try {
        const res = await axios.get(`${API_BASE}/${id}`);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const createPatient = async (data) => {
    try {
        const res = await axios.post(API_BASE, data);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const updatePatient = async (id, data) => {
    try {
        const res = await axios.put(`${API_BASE}/${id}`, data);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const deletePatient = async (id) => {
    try {
        const res = await axios.delete(`${API_BASE}/${id}`);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};
