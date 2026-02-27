import axios from "axios";

const PRODUCT_API = "http://localhost:8081/products";

export const addProduct = (product) => axios.post(PRODUCT_API, product);
export const getProducts = () => axios.get(PRODUCT_API);
export const updateProduct = (id, product) => axios.put(`${PRODUCT_API}/${id}`, product);
export const deleteProduct = (id) => axios.delete(`${PRODUCT_API}/${id}`);
