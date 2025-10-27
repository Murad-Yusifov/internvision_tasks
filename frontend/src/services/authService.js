// services/authService.js
// import api from './api';

import api from "./api";

export const login = async (email, password) => {
  const response = await api.post('/users/login', { email, password });
  // just return data, let caller handle storage
  return response.data;
};

export const register = async (name, email, password) => {
  const response = await api.post('/users/register', { name, email, password });

  return response.data
};

// export const logout = () => {
//   localStorage.removeItem('auth');
//   window.location.href = '/login';
// };

export const getCurrentUser = () => {
  const auth = JSON.parse(localStorage.getItem('auth'));
  return auth?.user || null;
};
