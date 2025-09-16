import axios from "axios";

const API_BASE = "http://localhost:4000/api/appointments";

export const getAppointments = async () => {
    try {
        const res = await axios.get(API_BASE);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const getAppointmentById = async (id) => {
    try {
        const res = await axios.get(`${API_BASE}/${id}`);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const createAppointment = async (data) => {
    try {
        const res = await axios.post(API_BASE, data);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const updateAppointment = async (id, data) => {
    try {
        const res = await axios.put(`${API_BASE}/${id}`, data);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

export const deleteAppointment = async (id) => {
    try {
        const res = await axios.delete(`${API_BASE}/${id}`);
        return res.data;
    } catch (err) {
        console.error(err);
        throw err;
    }
};
