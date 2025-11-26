import axios from 'axios';
import Config from 'react-native-config';

const productApi = axios.create({
  baseURL: `${Config.API_BASE_URL}/products`,
});

export const getProducts = async (params) => {
  try {
    const response = await productApi.get('/', { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch products:', error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await productApi.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch product with id ${id}:`, error);
    throw error;
  }
};

// Add other product API functions (create, update, delete) as needed...
