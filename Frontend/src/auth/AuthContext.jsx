import { createContext, useContext, useEffect, useState } from "react";
import api, { setAccessToken } from "../api/axios";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children, }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Optional: coba refresh saat load pertama (auto-login jika ada cookie)
    useEffect(() => {
        (async () => {
            try {
                const { data } = await api.post("/refresh");
                setAccessToken(data.accessToken);

                const me = await api.get("/me");
                setUser(me.data.user);
            } catch (_) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const login = async (email, password) => {
        const { data } = await api.post("/login", { email, password });
        setAccessToken(data.accessToken);
        setUser(data.user);
    };

    const register = async (name, email, password) => {
        await api.post("/register", { name, email, password });
    };

    const logout = async () => {
        await api.post("/logout");
        setAccessToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}