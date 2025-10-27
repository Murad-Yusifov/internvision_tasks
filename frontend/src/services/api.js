import axios from "axios"

const LOCAL_API="http://localhost:5000/api"
// const LOCAL_API="https://e-comerse-ki0s.onrender.com/api"

const api = axios.create({
    baseURL: LOCAL_API,
    timeout: 5000, // 5 second timeout
    headers: {
        'Content-Type': 'application/json'
    }
})

// Request interceptor
api.interceptors.request.use(
    (config) => {
       const auth = JSON.parse(localStorage.getItem("auth"));
if(auth && auth.token){
  if (!auth.expiresAt || new Date().getTime() <= auth.expiresAt) {
    config.headers.Authorization = `Bearer ${auth.token}`; // attach token
  } else {
    localStorage.removeItem("auth"); // token expired → remove
    window.location.href = '/login'; // force login
  }
}

        return config;
    },
    (error) => Promise.reject(error)
)

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        if (error.response?.status === 401) {
            localStorage.removeItem("auth");
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
)

export default api;

