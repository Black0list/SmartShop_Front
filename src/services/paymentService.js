import api from "../api/api.js";

export const getPayments = () => api.get("/admin/payments");
export const getPayment = (id) => api.get(`/admin/payments/${id}`);
export const createPayment = (type, data) => api.post(`/admin/payments?type=${type}`, data);
