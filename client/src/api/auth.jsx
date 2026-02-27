import axios from 'axios';

const BASE_URL = 'http://localhost:3000/auth';

export const signup = async (userData) => {
  try {
    const res = await axios.post(`${BASE_URL}/signup`, userData);
    return res.data; // { user: { id, name, email } }
  } catch (err) {
    console.error('Signup error', err);
    // rethrow so caller can show message
    throw err.response?.data || err;
  }
};

export const login = async (credentials) => {
  try {
    const res = await axios.post(`${BASE_URL}/login`, credentials);
    return res.data; // { user: {...} }
  } catch (err) {
    console.error('Login error', err);
    throw err.response?.data || err;
  }
};
