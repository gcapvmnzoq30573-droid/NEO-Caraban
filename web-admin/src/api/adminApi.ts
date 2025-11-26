import axios from 'axios';

const adminApi = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  // Here you would typically add the auth token to the headers
  // headers: { 'Authorization': `Bearer ${token}` }
});

export const getProducts = async () => {
  const { data } = await adminApi.get('/products');
  return data;
};

export const getUsers = async () => {
    const { data } = await adminApi.get('/users'); // Assuming a /users endpoint
    return data;
}

// Add other admin API functions as needed...
