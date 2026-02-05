import api from "../api/api.js";

export const loginReq = (data) => {
    return api.post("/auth/login", data);
}

export const getProfile = () => {
    return api.get("/me/profile");
}