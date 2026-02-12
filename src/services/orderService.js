import api from "../api/api.js";

export const getOrders = () => api.get("/admin/orders");
export const getOrder = (id) => api.get(`/admin/orders/${id}`);
export const createOrder = (data) => api.post("/admin/orders", data);
export const updateOrder = (id, data) => api.put(`/admin/orders/${id}`, data);
export const deleteOrder = (id) => api.delete(`/admin/orders/${id}`);
export const updateOrderStatus = (id, status) => api.post(`/admin/orders/${id}?status=${status}`);

export const getMyOrders = () => api.get("/me/orders");
