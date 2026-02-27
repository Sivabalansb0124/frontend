import axios from "axios";

const ORDER_API = "http://localhost:8082/orders";

export const createOrder = (order) => axios.post(ORDER_API, order);
export const getOrders = () => axios.get(ORDER_API);
export const updateOrderStatus = (id, status) =>
    axios.put(`${ORDER_API}/${id}/status?status=${status}`);
export const deleteOrder = (id) => axios.delete(`${ORDER_API}/${id}`);
