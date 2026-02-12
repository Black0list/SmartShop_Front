import api from "../api/api.js";

export const getPromoCodes = () => api.get("/admin/promocodes");
export const getPromoCode = (id) => api.get(`/admin/promocodes/${id}`);
export const createPromoCode = (data) => api.post("/admin/promocodes", data);
export const updatePromoCode = (id, data) => api.put(`/admin/promocodes/${id}`, data);
export const deletePromoCode = (id, hard = false) => api.delete(`/admin/promocodes/${id}?hard=${hard}`);
