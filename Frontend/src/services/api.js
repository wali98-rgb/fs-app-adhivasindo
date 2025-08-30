import axios from "axios";
import api from "../api/axios";

// Get all module
export const getModules = async () => {
    const response = await api.get('/modules');
    return response.data;
}

// Get module by ID
export const getModuleById = async (id) => {
    const response = await api.get(`/modules/${id}`);
    return response.data;
};

// Create module
export const createModule = async (module) => {
    const response = await api.post('/modules', module, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
}

// Update module
export const updateModule = async (id, data) => {
    // Kalau data JSON tanpa cover
    if (!(data instanceof FormData)) {
        const response = await api.post(`/modules/${id}`, data);
        return response.data;
    }

    // Kalau data formData (dengan cover), backend PHP lebih aman pakai POST
    const response = await api.post(`/modules/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
}

// Delete module
export const deleteModule = async (id) => {
    const response = await api.delete(`/modules/${id}`);
    return response.data;
};