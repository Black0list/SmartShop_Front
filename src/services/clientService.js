import api from "../api/api.js";

export const getClients = () => api.get("/admin/clients");
export const getClient = (id) => api.get(`/admin/clients/${id}`);
export const createClient = (data) => api.post("/admin/clients", data);
export const updateClient = (id, data) => api.put(`/admin/clients/${id}`, data);
export const deleteClient = (id) => api.delete(`/admin/clients/${id}`);
