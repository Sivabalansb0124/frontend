import { useState } from "react";
import { createOrder } from "../../api/orderApi";

export default function OrderForm() {
    const [form, setForm] = useState({ customerId: "", productIds: "", status: "pending" });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            customerId: form.customerId,
            productIds: form.productIds.split(","),
            status: form.status
        };
        const res = await createOrder(payload);
        alert("Order created: " + JSON.stringify(res.data));
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="customerId" placeholder="Customer ID" onChange={handleChange} />
            <input name="productIds" placeholder="Product IDs (comma separated)" onChange={handleChange} />
            <select name="status" onChange={handleChange}>
                <option value="pending">Pending</option>
                <option value="dispatched">Dispatched</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="canceled">Canceled</option>
            </select>
            <button type="submit">Create Order</button>
        </form>
    );
}
