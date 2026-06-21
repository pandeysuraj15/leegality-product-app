import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

export const getProducts = async (params) => {
  const response = await API.get("/products", {
    params,
  });

  return response.data;
};

export const getCategories = async () => {
  const response = await API.get("/products/categories");

  return response.data;
};

export const getProductsByCategory = async (category) => {
  const response = await API.get(`/products/category/${category}`);

  return response.data;
};

export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);

  return response.data;
};
