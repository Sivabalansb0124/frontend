import React, { useState, useEffect } from "react";
import { getOrders, createOrder, updateOrderStatus, deleteOrder } from "../api/orderApi";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [form, setForm] = useState({ customerId: "", productIds: "" });

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        const res = await getOrders();
        setOrders(res.data);
    };

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const order = {
            customerId: form.customerId,
            productIds: form.productIds.split(",").map((id) => id.trim())
        };
        await createOrder(order);
        fetchOrders();
        setForm({ customerId: "", productIds: "" });
    };

    const handleStatusUpdate = async (id, status) => {
        await updateOrderStatus(id, status);
        fetchOrders();
    };

    const handleDelete = async (id) => {
        await deleteOrder(id);
        fetchOrders();
    };

    return (
        <div className="page">
            <h2>Orders</h2>
            <form onSubmit={handleSubmit} className="form">
                <input name="customerId" placeholder="Customer ID" value={form.customerId} onChange={handleChange} />
                <input name="productIds" placeholder="Product IDs (comma separated)" value={form.productIds} onChange={handleChange} />
                <button type="submit">Create Order</button>
            </form>

            <ul className="list">
                {orders.map((o) => (
                    <li key={o.id}>
                        Order #{o.id} - Customer: {o.customerId} - Status: {o.status}
                        <div>
                            <button onClick={() => handleStatusUpdate(o.id, "canceled")}>Cancel</button>
                            <button onClick={() => handleStatusUpdate(o.id, "dispatched")}>Dispatch</button>
                            <button onClick={() => handleStatusUpdate(o.id, "shipped")}>Ship</button>
                            <button onClick={() => handleStatusUpdate(o.id, "delivered")}>Deliver</button>
                            <button onClick={() => handleDelete(o.id)}>Delete</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
