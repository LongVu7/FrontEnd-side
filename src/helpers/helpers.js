import axios from 'axios';
import router from '../router/router';

const baseURL = 'http://localhost:3000/api/words/';
const authURL = 'http://localhost:3000/api/auth/';

const handleError = fn => (...params) =>
  fn(...params).catch(error => {
    console.log(error);
    // FIX 1: Check for both 401 and 403
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      router.push({ name: 'Login' });
    }
    throw error;
  });

const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  };
}

export const api = {
  register: handleError(async payload => {
    const res = await axios.post(authURL + 'register', payload);
    return res.data;
  }),
  login: handleError(async payload => {
    const res = await axios.post(authURL + 'login', payload);
    return res.data;
  }),

  getWord: handleError(async id => {
    const res = await axios.get(baseURL + id, getAuthHeaders());
    return res.data;
  }),
  getWords: handleError(async () => {
    const res = await axios.get(baseURL, getAuthHeaders());
    return res.data;
  }),
  deleteWord: handleError(async id => {
    const res = await axios.delete(baseURL + id, getAuthHeaders());
    return res.data;
  }),
  createWord: handleError(async payload => {
    const res = await axios.post(baseURL, payload, getAuthHeaders());
    return res.data;
  }),
  updateWord: handleError(async payload => {
    const res = await axios.put(baseURL + payload._id, payload, getAuthHeaders());
    return res.data;
  })
};