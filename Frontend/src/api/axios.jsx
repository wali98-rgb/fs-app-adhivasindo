import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api",
    withCredentials: true, // Kirim cookie refresh_token dengan setiap permintaan
});

// Simpan access token di memori (lebih aman daripada locakStorage/sessionStorage)
let accessToken = null;
export const setAccessToken = (token) => {
    accessToken = token;
};

export const getAccessToken = () => accessToken;

// Request: pasang Authorization jika ada access token
api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Response: refresh token jika akses ditolak (401)
let isRefreshing = false;
let pending = [];

function onRefreshed(newToken) {
    pending.forEach((cb) => cb(newToken));
    pending = [];
}

api.interceptors.response.use(
    (res) => res,
    async (err) => {
        const original = err.config;
        if (err.response?.status === 401 && !original._retry) {
            if (isRefreshing) {
                return new Promise((resolve) => {
                    pending.push((t) => {
                        original.headers.Authorization = `Bearer ${t}`;
                        resolve(api(original));
                    });
                });
            }

            original._retry = true;
            isRefreshing = true;

            try {
                const { data } = await api.post("/refresh"); // Cookie dibaca server
                setAccessToken(data.accessToken);
                onRefreshed(data.accessToken);
                original.headers.Authorization = `Bearer ${data.accessToken}`;
                return api(original);
            } catch (e) {
                // Gagal refresh token -> logout user
                setAccessToken(null);
                window.location.href = "/login";
                return Promise.reject(e);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(err);
    }
);

export default api;