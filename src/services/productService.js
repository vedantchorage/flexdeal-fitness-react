import { productsData, searchProductsByName, getProductById, getProductsByType } from '../data/productsData';

export const getAllProducts = () => {
  return productsData;
};

export const searchProducts = async (query) => {
  // Simulate async API call
  await new Promise(resolve => setTimeout(resolve, 300));
  return searchProductsByName(query);
};

export const getProduct = async (id) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return getProductById(id);
};

export const getProductsByCategory = async (type) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return getProductsByType(type);
};