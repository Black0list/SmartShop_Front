import {createContext, use, useContext, useState} from "react";
import { loginReq } from "../services/authService.js";

const AuthContext = createContext(null);

export const  AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const login = async (credentials) => {
        setLoading(true);
        try {
            const res = await loginReq(credentials);
            console.log("Data:", res);
            setUser(res.data);
            return { success: true, message: res.data.message || "Login successful" };
        } catch (error) {
            const message = error.response?.data?.message || "Login failed. Please try again.";
            return { success: false, message };
        } finally {
            setLoading(false);
        }
    };


    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);