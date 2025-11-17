import axios from "axios";

// console.log("VITE_BACKEND_URL =", import.meta.env.VITE_BACKEND_URL);

const axiosClient = axios.create({

baseURL: import.meta.env.VITE_BACKEND_URL + "/api" ,
withCredentials: true,
withXSRFToken: true,
headers: { Accept: "application/json" },

});

axiosClient.interceptors.request.use(function (config) {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
});

export default axiosClient ;


